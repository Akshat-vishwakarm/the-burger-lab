interface BoxSlice {
  type: string;
  start: number;
  end: number;
  headerSize: number;
}

interface ParsedVideoTrack {
  codec: string;
  description: Uint8Array;
  width: number;
  height: number;
  timescale: number;
  samples: Array<{
    offset: number;
    size: number;
    ptsUs: number;
    isKey: boolean;
  }>;
}

const CONTAINER_BOXES = new Set(['moov', 'trak', 'mdia', 'minf', 'stbl']);

function readBoxHeader(view: DataView, offset: number, limit: number): BoxSlice | null {
  if (offset + 8 > limit) return null;
  let size = view.getUint32(offset);
  const type = String.fromCharCode(
    view.getUint8(offset + 4),
    view.getUint8(offset + 5),
    view.getUint8(offset + 6),
    view.getUint8(offset + 7),
  );
  let headerSize = 8;
  if (size === 1) {
    if (offset + 16 > limit) return null;
    size = Number(view.getBigUint64(offset + 8));
    headerSize = 16;
  } else if (size === 0) {
    size = limit - offset;
  }
  if (size < headerSize || offset + size > limit) return null;
  return { type, start: offset, end: offset + size, headerSize };
}

function collectDirectChildren(view: DataView, start: number, end: number): BoxSlice[] {
  const boxes: BoxSlice[] = [];
  let cursor = start;
  while (cursor < end) {
    const box = readBoxHeader(view, cursor, end);
    if (!box) break;
    boxes.push(box);
    cursor = box.end;
  }
  return boxes;
}

function findFirstBox(view: DataView, start: number, end: number, target: string): BoxSlice | null {
  let cursor = start;
  while (cursor < end) {
    const box = readBoxHeader(view, cursor, end);
    if (!box) break;
    if (box.type === target) return box;
    if (CONTAINER_BOXES.has(box.type)) {
      const nested = findFirstBox(view, box.start + box.headerSize, box.end, target);
      if (nested) return nested;
    }
    cursor = box.end;
  }
  return null;
}

export function parseMp4VideoTrack(buffer: ArrayBuffer): ParsedVideoTrack {
  const bytes = new Uint8Array(buffer);
  const view = new DataView(buffer);

  const moov = findFirstBox(view, 0, bytes.length, 'moov');
  if (!moov) throw new Error('MP4 missing moov atom');

  const traks = collectDirectChildren(view, moov.start + moov.headerSize, moov.end).filter(
    (b) => b.type === 'trak',
  );

  for (const trak of traks) {
    const hdlr = findFirstBox(view, trak.start + trak.headerSize, trak.end, 'hdlr');
    if (!hdlr) continue;
    const hdlrBody = hdlr.start + hdlr.headerSize;
    const handlerType = String.fromCharCode(
      view.getUint8(hdlrBody + 8),
      view.getUint8(hdlrBody + 9),
      view.getUint8(hdlrBody + 10),
      view.getUint8(hdlrBody + 11),
    );
    if (handlerType !== 'vide') continue;

    const mdhd = findFirstBox(view, trak.start + trak.headerSize, trak.end, 'mdhd');
    const stbl = findFirstBox(view, trak.start + trak.headerSize, trak.end, 'stbl');
    if (!mdhd || !stbl) throw new Error('Video track missing mdhd or stbl');

    const mdhdBody = mdhd.start + mdhd.headerSize;
    const mdhdVer = view.getUint8(mdhdBody);
    const timescale = mdhdVer === 0 ? view.getUint32(mdhdBody + 12) : view.getUint32(mdhdBody + 20);

    const stblChildren = collectDirectChildren(view, stbl.start + stbl.headerSize, stbl.end);
    const byType = new Map<string, BoxSlice>();
    for (const child of stblChildren) byType.set(child.type, child);

    const stsd = byType.get('stsd');
    const stts = byType.get('stts');
    const stsc = byType.get('stsc');
    const stsz = byType.get('stsz');
    const stco = byType.get('stco') ?? byType.get('co64');
    const stss = byType.get('stss');
    const ctts = byType.get('ctts');

    if (!stsd || !stts || !stsc || !stsz || !stco) {
      throw new Error('Video stbl missing required sample tables');
    }

    // Parse stsd -> avc1 -> avcC
    const stsdEntriesStart = stsd.start + stsd.headerSize + 8;
    const avc1 = readBoxHeader(view, stsdEntriesStart, stsd.end);
    if (!avc1 || (avc1.type !== 'avc1' && avc1.type !== 'avc3')) {
      throw new Error(`Unsupported video sample entry: ${avc1?.type ?? 'none'}`);
    }

    const avc1Body = avc1.start + avc1.headerSize;
    const width = view.getUint16(avc1Body + 24);
    const height = view.getUint16(avc1Body + 26);

    const avc1Children = collectDirectChildren(view, avc1Body + 78, avc1.end);
    const avcC = avc1Children.find((b) => b.type === 'avcC');
    if (!avcC) throw new Error('Missing avcC box in video sample entry');

    const avcCStart = avcC.start + avcC.headerSize;
    const description = bytes.slice(avcCStart, avcC.end);
    const profile = description[1].toString(16).padStart(2, '0');
    const compat = description[2].toString(16).padStart(2, '0');
    const level = description[3].toString(16).padStart(2, '0');
    const codec = `avc1.${profile}${compat}${level}`;

    // Parse stsz (sample sizes)
    const stszBody = stsz.start + stsz.headerSize;
    const fixedSampleSize = view.getUint32(stszBody + 4);
    const sampleCount = view.getUint32(stszBody + 8);
    const sizes = new Uint32Array(sampleCount);
    if (fixedSampleSize !== 0) {
      sizes.fill(fixedSampleSize);
    } else {
      for (let i = 0; i < sampleCount; i++) {
        sizes[i] = view.getUint32(stszBody + 12 + i * 4);
      }
    }

    // Parse stts (decode timestamps)
    const sttsBody = stts.start + stts.headerSize;
    const sttsCount = view.getUint32(sttsBody + 4);
    const dtsList = new Float64Array(sampleCount);
    let dtsCursor = 0;
    let sIdx = 0;
    for (let i = 0; i < sttsCount; i++) {
      const count = view.getUint32(sttsBody + 8 + i * 8);
      const delta = view.getUint32(sttsBody + 12 + i * 8);
      for (let j = 0; j < count && sIdx < sampleCount; j++) {
        dtsList[sIdx++] = dtsCursor;
        dtsCursor += delta;
      }
    }

    // Parse ctts (composition offsets for B-frames)
    const ctsOffsets = new Int32Array(sampleCount);
    if (ctts) {
      const cttsBody = ctts.start + ctts.headerSize;
      const cttsVer = view.getUint8(cttsBody);
      const cttsCount = view.getUint32(cttsBody + 4);
      let cIdx = 0;
      for (let i = 0; i < cttsCount; i++) {
        const count = view.getUint32(cttsBody + 8 + i * 8);
        const offsetVal =
          cttsVer === 0 ? view.getUint32(cttsBody + 12 + i * 8) : view.getInt32(cttsBody + 12 + i * 8);
        for (let j = 0; j < count && cIdx < sampleCount; j++) {
          ctsOffsets[cIdx++] = offsetVal;
        }
      }
    }

    // Parse stss (sync samples)
    const syncSamples = new Set<number>();
    if (stss) {
      const stssBody = stss.start + stss.headerSize;
      const syncCount = view.getUint32(stssBody + 4);
      for (let i = 0; i < syncCount; i++) {
        syncSamples.add(view.getUint32(stssBody + 8 + i * 4));
      }
    } else {
      for (let i = 1; i <= sampleCount; i++) syncSamples.add(i);
    }

    // Parse stco / co64 (chunk offsets)
    const stcoBody = stco.start + stco.headerSize;
    const chunkCount = view.getUint32(stcoBody + 4);
    const chunkOffsets = new Float64Array(chunkCount);
    if (stco.type === 'stco') {
      for (let i = 0; i < chunkCount; i++) {
        chunkOffsets[i] = view.getUint32(stcoBody + 8 + i * 4);
      }
    } else {
      for (let i = 0; i < chunkCount; i++) {
        chunkOffsets[i] = Number(view.getBigUint64(stcoBody + 8 + i * 8));
      }
    }

    // Parse stsc (sample-to-chunk)
    const stscBody = stsc.start + stsc.headerSize;
    const stscCount = view.getUint32(stscBody + 4);
    const stscEntries: Array<{ firstChunk: number; samplesPerChunk: number }> = [];
    for (let i = 0; i < stscCount; i++) {
      stscEntries.push({
        firstChunk: view.getUint32(stscBody + 8 + i * 12),
        samplesPerChunk: view.getUint32(stscBody + 12 + i * 12),
      });
    }

    const samples: ParsedVideoTrack['samples'] = [];
    let sampleCursor = 0;
    let stscPtr = 0;

    for (let chunkIdx = 0; chunkIdx < chunkCount && sampleCursor < sampleCount; chunkIdx++) {
      const chunkNum = chunkIdx + 1;
      while (stscPtr + 1 < stscEntries.length && chunkNum >= stscEntries[stscPtr + 1].firstChunk) {
        stscPtr++;
      }
      const perChunk = stscEntries[stscPtr]?.samplesPerChunk ?? 1;
      let byteOffset = chunkOffsets[chunkIdx];

      for (let k = 0; k < perChunk && sampleCursor < sampleCount; k++) {
        const size = sizes[sampleCursor];
        const pts = dtsList[sampleCursor] + ctsOffsets[sampleCursor];
        const ptsUs = Math.round((pts / timescale) * 1_000_000);
        samples.push({
          offset: byteOffset,
          size,
          ptsUs,
          isKey: syncSamples.has(sampleCursor + 1),
        });
        byteOffset += size;
        sampleCursor++;
      }
    }

    return { codec, description, width, height, timescale, samples };
  }

  throw new Error('No video track found in MP4');
}

export interface DecodedFrame {
  timestamp: number;
  bitmap: ImageBitmap;
}

export async function decodeMp4ToBitmaps(
  buffer: ArrayBuffer,
  options: {
    targetWidth: number;
    targetHeight: number;
    signal?: AbortSignal;
    onFrameDecoded?: (decodedCount: number, totalCount: number) => void;
  },
): Promise<DecodedFrame[]> {
  if (typeof VideoDecoder === 'undefined') {
    throw new Error('WebCodecs VideoDecoder not supported');
  }

  const track = parseMp4VideoTrack(buffer);
  const config: VideoDecoderConfig = {
    codec: track.codec,
    codedWidth: track.width,
    codedHeight: track.height,
    description: track.description,
    hardwareAcceleration: 'prefer-hardware',
  };

  const support = await VideoDecoder.isConfigSupported(config);
  if (!support.supported) {
    throw new Error(`VideoDecoder does not support ${track.codec}`);
  }

  const rawBytes = new Uint8Array(buffer);
  const pendingBitmaps: Array<Promise<DecodedFrame>> = [];
  let decodedCount = 0;
  let decodeError: Error | null = null;

  const decoder = new VideoDecoder({
    output: (frame) => {
      const ts = frame.timestamp;
      const promise = createImageBitmap(frame, {
        resizeWidth: options.targetWidth,
        resizeHeight: options.targetHeight,
        resizeQuality: 'high',
      }).then((bitmap) => {
        decodedCount++;
        options.onFrameDecoded?.(decodedCount, track.samples.length);
        return { timestamp: ts, bitmap };
      });
      frame.close();
      pendingBitmaps.push(promise);
    },
    error: (err) => {
      decodeError = err instanceof Error ? err : new Error(String(err));
    },
  });

  decoder.configure(config);

  for (const sample of track.samples) {
    if (options.signal?.aborted) {
      if (decoder.state !== 'closed') decoder.close();
      throw new DOMException('Aborted', 'AbortError');
    }
    const chunkData = rawBytes.subarray(sample.offset, sample.offset + sample.size);
    decoder.decode(
      new EncodedVideoChunk({
        type: sample.isKey ? 'key' : 'delta',
        timestamp: sample.ptsUs,
        data: chunkData,
      }),
    );
  }

  await decoder.flush();
  if (decoder.state !== 'closed') decoder.close();
  if (decodeError) throw decodeError;

  const frames = await Promise.all(pendingBitmaps);
  if (options.signal?.aborted) {
    for (const f of frames) f.bitmap.close();
    throw new DOMException('Aborted', 'AbortError');
  }

  frames.sort((a, b) => a.timestamp - b.timestamp);
  return frames;
}
