import { useCallback, useEffect, useRef, useState } from 'react';
import { decodeMp4ToBitmaps, type DecodedFrame } from '../lib/mp4Decoder';
import { mapProgressToFrameIndex, progressToVideoSeconds } from '../lib/timelineMapping';

export type EngineMode = 'poster' | 'webcodecs' | 'video-fallback';

interface UseBurgerVideoEngineResult {
  canvasRef: React.RefObject<HTMLCanvasElement | null>;
  fallbackVideoRef: React.RefObject<HTMLVideoElement | null>;
  engineMode: EngineMode;
  loadPercent: number;
  isDecodedReady: boolean;
  drawAtProgress: (progress: number, force?: boolean) => void;
}

const VIDEO_URL = '/Chicken_burger_animation_sequence_c5c94b97_1080p.mp4';
const POSTER_URL = '/poster-frame0.webp';
const VIDEO_DURATION_SEC = 3.9167;

export function useBurgerVideoEngine(): UseBurgerVideoEngineResult {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const fallbackVideoRef = useRef<HTMLVideoElement | null>(null);
  const framesRef = useRef<DecodedFrame[]>([]);
  const posterBitmapRef = useRef<ImageBitmap | null>(null);
  const lastDrawnFrameRef = useRef<number>(-1);
  const lastProgressRef = useRef<number>(0);
  const modeRef = useRef<EngineMode>('poster');
  const pendingSeekTimeRef = useRef<number | null>(null);
  const isSeekingRef = useRef<boolean>(false);

  const [engineMode, setEngineMode] = useState<EngineMode>('poster');
  const [loadPercent, setLoadPercent] = useState<number>(0);
  const [isDecodedReady, setIsDecodedReady] = useState<boolean>(false);

  const drawBitmapToCanvas = useCallback((bitmap: ImageBitmap) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (canvas.width !== bitmap.width || canvas.height !== bitmap.height) {
      canvas.width = bitmap.width;
      canvas.height = bitmap.height;
    }
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;
    ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  }, []);

  const syncFallbackVideoTime = useCallback((targetTime: number) => {
    const video = fallbackVideoRef.current;
    if (!video || video.readyState < 1) return;
    if (isSeekingRef.current) {
      pendingSeekTimeRef.current = targetTime;
      return;
    }
    if (Math.abs(video.currentTime - targetTime) < 0.025) return;
    isSeekingRef.current = true;
    video.currentTime = Math.max(0, Math.min(video.duration || VIDEO_DURATION_SEC, targetTime));
  }, []);

  const drawAtProgress = useCallback(
    (progress: number, force = false) => {
      lastProgressRef.current = progress;
      const frames = framesRef.current;

      if (modeRef.current === 'webcodecs' && frames.length > 0) {
        const idx = mapProgressToFrameIndex(progress, frames.length);
        if (!force && idx === lastDrawnFrameRef.current) return;
        lastDrawnFrameRef.current = idx;
        drawBitmapToCanvas(frames[idx].bitmap);
        return;
      }

      if (modeRef.current === 'video-fallback') {
        const videoDuration = fallbackVideoRef.current?.duration || VIDEO_DURATION_SEC;
        const targetSec = Math.min(videoDuration, progressToVideoSeconds(progress));
        syncFallbackVideoTime(targetSec);
        return;
      }

      if (posterBitmapRef.current && (force || lastDrawnFrameRef.current !== 0)) {
        lastDrawnFrameRef.current = 0;
        drawBitmapToCanvas(posterBitmapRef.current);
      }
    },
    [drawBitmapToCanvas, syncFallbackVideoTime],
  );

  // Instant poster draw on mount + WebCodecs fetch/decode pipeline
  useEffect(() => {
    const controller = new AbortController();
    let disposed = false;

    const loadPoster = async () => {
      try {
        const res = await fetch(POSTER_URL, { signal: controller.signal });
        const blob = await res.blob();
        const bmp = await createImageBitmap(blob);
        if (disposed) {
          bmp.close();
          return;
        }
        posterBitmapRef.current = bmp;
        if (modeRef.current === 'poster') {
          drawBitmapToCanvas(bmp);
        }
      } catch {
        // Ignore abort/network race; video pipeline handles display
      }
    };

    const loadAndDecodeMp4 = async () => {
      try {
        const response = await fetch(VIDEO_URL, { signal: controller.signal });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);

        const contentLength = Number(response.headers.get('content-length')) || 5_303_138;
        let buffer: ArrayBuffer;

        if (response.body) {
          const reader = response.body.getReader();
          const chunks: Uint8Array[] = [];
          let received = 0;

          while (true) {
            const { done, value } = await reader.read();
            if (done) break;
            chunks.push(value);
            received += value.byteLength;
            if (!disposed) {
              setLoadPercent(Math.min(70, Math.round((received / contentLength) * 70)));
            }
          }

          const merged = new Uint8Array(received);
          let pos = 0;
          for (const chunk of chunks) {
            merged.set(chunk, pos);
            pos += chunk.byteLength;
          }
          buffer = merged.buffer;
        } else {
          buffer = await response.arrayBuffer();
        }

        if (disposed) return;

        const isNarrowScreen = window.innerWidth < 768;
        const targetWidth = isNarrowScreen ? 1024 : 1440;
        const targetHeight = isNarrowScreen ? 576 : 810;

        const frames = await decodeMp4ToBitmaps(buffer, {
          targetWidth,
          targetHeight,
          signal: controller.signal,
          onFrameDecoded: (decoded, total) => {
            if (!disposed) {
              setLoadPercent(70 + Math.round((decoded / Math.max(1, total)) * 30));
            }
          },
        });

        if (disposed) {
          for (const f of frames) f.bitmap.close();
          return;
        }

        framesRef.current = frames;
        modeRef.current = 'webcodecs';
        lastDrawnFrameRef.current = -1;
        setEngineMode('webcodecs');
        setLoadPercent(100);
        setIsDecodedReady(true);
        drawAtProgress(lastProgressRef.current);
      } catch (err) {
        if ((err as Error)?.name === 'AbortError' || disposed) return;
        // Fallback to native HTML5 video element if WebCodecs is unavailable
        modeRef.current = 'video-fallback';
        setEngineMode('video-fallback');
        setLoadPercent(100);
        setIsDecodedReady(true);
      }
    };

    loadPoster();
    loadAndDecodeMp4();

    return () => {
      disposed = true;
      controller.abort();
      if (posterBitmapRef.current) {
        posterBitmapRef.current.close();
        posterBitmapRef.current = null;
      }
      for (const f of framesRef.current) {
        f.bitmap.close();
      }
      framesRef.current = [];
    };
  }, [drawAtProgress, drawBitmapToCanvas]);

  // Fallback <video> seek coalescing handler
  useEffect(() => {
    const video = fallbackVideoRef.current;
    if (!video || engineMode !== 'video-fallback') return;

    const handleSeeked = () => {
      isSeekingRef.current = false;
      if (pendingSeekTimeRef.current !== null) {
        const next = pendingSeekTimeRef.current;
        pendingSeekTimeRef.current = null;
        syncFallbackVideoTime(next);
      }
    };

    video.addEventListener('seeked', handleSeeked);
    return () => video.removeEventListener('seeked', handleSeeked);
  }, [engineMode, syncFallbackVideoTime]);

  return {
    canvasRef,
    fallbackVideoRef,
    engineMode,
    loadPercent,
    isDecodedReady,
    drawAtProgress,
  };
}
