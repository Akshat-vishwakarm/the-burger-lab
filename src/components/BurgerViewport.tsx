import type { EngineMode } from '../hooks/useBurgerVideoEngine';
import { INGREDIENT_CALLOUTS } from '../lib/timelineMapping';

interface BurgerViewportProps {
  canvasRef: React.RefObject<HTMLCanvasElement | null>;
  fallbackVideoRef: React.RefObject<HTMLVideoElement | null>;
  engineMode: EngineMode;
  progress: number;
  onFallbackReady: () => void;
}

export function BurgerViewport({
  canvasRef,
  fallbackVideoRef,
  engineMode,
  progress,
  onFallbackReady,
}: BurgerViewportProps) {
  // Subtle reactive ambient energy across the 3 milestones (0.0s, 2.0s, 4.0s)
  const isIngredientsAct = progress >= 0.35 && progress < 0.79;
  const isFinaleAct = progress >= 0.79;

  // Compute desktop comic ingredient callout visibility centered around 2.0s (progress 0.50)
  const calloutAlpha =
    progress < 0.38
      ? 0
      : progress < 0.47
        ? (progress - 0.38) / 0.09
        : progress <= 0.72
          ? 1
          : progress < 0.8
            ? 1 - (progress - 0.72) / 0.08
            : 0;

  return (
    <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden bg-[#003689]">
      {/* Textured Comic Halftone + Grain Backdrop matching the video cobalt #003B8F */}
      <div className="halftone-dots absolute inset-0 opacity-90" />
      <div className="comic-grunge-grain pointer-events-none absolute inset-0" />

      {/* Reactive Radial Comic Aura Behind Stage */}
      <div
        className="comic-sunburst absolute h-[140vmax] w-[140vmax] transition-opacity duration-500"
        style={{ opacity: isFinaleAct ? 0.95 : isIngredientsAct ? 0.62 : 0.35 }}
      />
      <div
        className="absolute inset-0 transition-opacity duration-500"
        style={{
          opacity: isIngredientsAct ? 0.45 : isFinaleAct ? 0.44 : 0.24,
          background: isIngredientsAct
            ? 'radial-gradient(circle at 50% 48%, rgba(255,107,0,0.42) 0%, rgba(0,59,143,0) 64%)'
            : isFinaleAct
              ? 'radial-gradient(circle at 50% 50%, rgba(255,212,0,0.36) 0%, rgba(0,59,143,0) 64%)'
              : 'radial-gradient(circle at 50% 50%, rgba(0,120,255,0.28) 0%, rgba(0,35,97,0) 65%)',
        }}
      />

      {/* Centered 16:9 Stage Wrapper: true 16:9 geometry on md+ so SVG callouts stay laser-aligned */}
      <div
        className="
          relative flex shrink-0 items-center justify-center
          translate-y-5 h-[43vh] w-[134vw] max-w-none
          sm:translate-y-4 sm:h-[54vh] sm:w-[124vw]
          md:translate-y-0 md:h-[100vh] md:w-[177.78vh]
          video-edge-blend-mobile md:video-edge-blend-desktop
        "
      >
        <div className="relative aspect-video h-full w-full">
          {/* Primary GPU ImageBitmap Canvas (WebCodecs + Instant Poster) */}
          <canvas
            ref={canvasRef}
            className={`h-full w-full object-cover ${
              engineMode === 'video-fallback' ? 'hidden' : 'block'
            }`}
          />

          {/* Automatic Fallback HTML5 Video Element (when WebCodecs H.264 is unavailable) */}
          <video
            ref={fallbackVideoRef}
            src="/Chicken_burger_animation_sequence_c5c94b97_1080p.mp4"
            poster="/poster-frame0.webp"
            muted
            playsInline
            preload="auto"
            onLoadedData={onFallbackReady}
            className={`h-full w-full object-cover ${
              engineMode === 'video-fallback' ? 'block' : 'hidden'
            }`}
          />

          {/* Scroll 2 (2.0s) Desktop Precision Comic Ingredient Callouts */}
          {calloutAlpha > 0.02 && (
            <div
              className="pointer-events-none absolute inset-0 hidden lg:block"
              style={{ opacity: calloutAlpha }}
            >
              <svg
                viewBox="0 0 1000 562.5"
                className="h-full w-full"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                {INGREDIENT_CALLOUTS.map((item, idx) => {
                  // Stagger reveal into 2.0s (progress 0.41 -> 0.50)
                  const staggerGate = 0.405 + idx * 0.011;
                  const itemProg = Math.max(0, Math.min(1, (progress - staggerGate) / 0.04));
                  if (itemProg <= 0.02) return null;

                  const tx = item.targetX * 10;
                  const ty = item.targetY * 5.625;
                  const bx = item.badgeX * 10;
                  const by = item.badgeY * 5.625;
                  const elbowX = item.side === 'left' ? bx + 26 : bx - 26;

                  return (
                    <g key={item.id} style={{ opacity: itemProg }}>
                      {/* Ink shadow line */}
                      <polyline
                        points={`${bx},${by} ${elbowX},${by} ${tx},${ty}`}
                        fill="none"
                        stroke="#0A1024"
                        strokeWidth="4.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      {/* Colored comic leader line */}
                      <polyline
                        points={`${bx},${by} ${elbowX},${by} ${tx},${ty}`}
                        fill="none"
                        stroke={item.accent}
                        strokeWidth="2.2"
                        strokeDasharray="6 4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      {/* Target bullseye dot on the actual burger ingredient */}
                      <circle cx={tx} cy={ty} r="7.5" fill="#0A1024" />
                      <circle cx={tx} cy={ty} r="4.5" fill={item.accent} />
                    </g>
                  );
                })}
              </svg>

              {/* HTML Crisp Comic Callout Labels Anchored to the Exact Leader Endpoints */}
              {INGREDIENT_CALLOUTS.map((item, idx) => {
                const staggerGate = 0.405 + idx * 0.011;
                const itemProg = Math.max(0, Math.min(1, (progress - staggerGate) / 0.04));
                if (itemProg <= 0.02) return null;

                const isLeft = item.side === 'left';
                const translateY = (1 - itemProg) * 14;

                return (
                  <div
                    key={item.id}
                    className="
                      absolute -translate-y-1/2 rounded-lg border-2 border-[#0A1024]
                      bg-[#002361]/92 px-3 py-1.5 backdrop-blur-sm comic-shadow-sm
                    "
                    style={{
                      left: `${item.badgeX}%`,
                      top: `${item.badgeY}%`,
                      transform: `translate(${isLeft ? '-100%' : '0%'}, calc(-50% + ${translateY}px))`,
                      opacity: itemProg,
                    }}
                  >
                    <div className="flex items-center gap-1.5">
                      <span
                        className="inline-block h-2.5 w-2.5 shrink-0 rounded-full border border-[#0A1024]"
                        style={{ backgroundColor: item.accent }}
                      />
                      <span className="font-condensed whitespace-nowrap text-sm font-black tracking-wide text-white uppercase">
                        {item.label}
                      </span>
                    </div>
                    <p className="mt-0.5 whitespace-nowrap text-[11px] font-medium text-[#FFD400]">
                      {item.detail}
                    </p>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Subtle top/bottom vignette scrims on mobile for crystal-clear typography contrast */}
      <div
        className="
          pointer-events-none absolute inset-x-0 top-0 h-[28vh]
          bg-gradient-to-b from-[#002361]/95 via-[#002361]/55 to-transparent
          lg:h-24 lg:from-[#002361]/70 lg:via-transparent
        "
      />
      <div
        className="
          pointer-events-none absolute inset-x-0 bottom-0 h-[34vh]
          bg-gradient-to-t from-[#002361] via-[#002361]/80 to-transparent
          lg:h-24 lg:from-[#002361]/75 lg:via-transparent
        "
      />
    </div>
  );
}
