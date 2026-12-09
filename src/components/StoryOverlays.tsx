import { ArrowDown, ArrowRight, Crown, Sparkles } from 'lucide-react';
import { INGREDIENT_CALLOUTS } from '../lib/timelineMapping';

interface StoryOverlaysProps {
  progress: number;
  onScrollTo: (targetProgress: number) => void;
  onOpenOrder: () => void;
}

export function StoryOverlays({ progress, onScrollTo, onOpenOrder }: StoryOverlaysProps) {
  const showScrollCue = progress < 0.14;
  const isAct3Interactive = progress >= 0.78;

  return (
    <div className="pointer-events-none fixed inset-0 z-20 overflow-hidden">
      {/* ============================================================
          SCROLL 1 — 0.0 SECONDS · THE BIG INTRO
          ============================================================ */}
      <section
        data-milestone="01"
        aria-label="Scroll 1: The Big Intro"
        className="act-panel-01 absolute inset-0 mx-auto flex max-w-[1520px] flex-col justify-between px-4 pt-[7.25rem] pb-4 sm:px-8 sm:pt-28 lg:flex-row lg:items-center lg:py-0"
      >
        {/* Left / Top Editorial Block */}
        <div className="act-01-left max-w-md lg:max-w-[20.5vw]">
          <div className="mb-2 inline-flex items-center gap-2 rounded-full border-2 border-[#0A1024] bg-[#FFD400] px-3 py-0.5 text-[#0A1024] comic-shadow-sm">
            <Crown className="h-3.5 w-3.5 stroke-[2.6]" />
            <span className="font-condensed text-[11px] font-black tracking-[0.16em] uppercase sm:text-xs">
              0.0s · THE BIG INTRO
            </span>
          </div>

          <h1 className="font-display text-[clamp(2.5rem,4.9vw,5rem)] leading-[0.88] tracking-tight text-white uppercase comic-text-shadow-lg">
            MEET THE{' '}
            <span className="inline-block text-[#FFD400]">KING.</span>
          </h1>

          <p className="font-condensed mt-2.5 inline-block rounded-xl border-2 border-[#0A1024] bg-[#002361]/92 px-3 py-1.5 text-[clamp(1rem,1.8vw,1.65rem)] font-extrabold leading-tight tracking-wide text-[#FFD400] uppercase comic-shadow-sm">
            Double the crunch. Double the attitude.
          </p>
        </div>

        {/* Right / Bottom Editorial Card */}
        <div className="act-01-right flex flex-col items-start gap-2.5 lg:max-w-[20.5vw] lg:items-end lg:text-right">
          <div className="rounded-2xl border-[3px] border-[#0A1024] bg-[#002361]/92 px-4 py-3 backdrop-blur-sm comic-shadow sm:px-5 sm:py-4">
            <p className="text-sm font-semibold italic text-white/95 sm:text-base lg:text-lg">
              “A burger built to rule your cravings.”
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-2 lg:justify-end">
              <span className="rounded-md border border-[#0A1024] bg-[#FF6B00] px-2.5 py-0.5 font-condensed text-xs font-black tracking-wider text-white uppercase">
                DOUBLE CRISPY CHICKEN
              </span>
              <span className="rounded-md border border-[#0A1024] bg-white px-2.5 py-0.5 font-condensed text-xs font-black tracking-wider text-[#0A1024] uppercase">
                SIGNATURE ₹499
              </span>
            </div>
          </div>

          {/* Scroll Prompt Cue */}
          <button
            type="button"
            onClick={() => onScrollTo(0.5)}
            className={`pointer-events-auto flex items-center gap-2 rounded-full border-2 border-[#0A1024] bg-[#FFD400] px-4 py-2 font-condensed text-xs font-black tracking-[0.14em] text-[#0A1024] uppercase comic-shadow-sm transition-all duration-300 hover:-translate-y-0.5 ${
              showScrollCue ? 'opacity-100' : 'pointer-events-none opacity-0'
            }`}
          >
            <span>SCROLL TO UNLOCK LAYERS</span>
            <ArrowDown className="h-4 w-4 animate-bounce stroke-[2.75]" />
          </button>
        </div>
      </section>

      {/* ============================================================
          SCROLL 2 — 2.0 SECONDS · THE INGREDIENTS
          ============================================================ */}
      <section
        data-milestone="02"
        aria-label="Scroll 2: The Ingredients"
        className="act-panel-02 absolute inset-0 mx-auto flex max-w-[1520px] flex-col justify-between px-4 pt-[7.25rem] pb-4 opacity-0 sm:px-8 sm:pt-28 lg:justify-start lg:pt-20"
      >
        {/* Top-Left Editorial Header (stays cleanly above y=38% so SVG callouts never collide!) */}
        <div className="act-02-head max-w-md lg:max-w-[22.5vw]">
          <div className="mb-1.5 inline-flex items-center gap-2 rounded-full border-2 border-[#0A1024] bg-[#FF6B00] px-3 py-0.5 text-white comic-shadow-sm">
            <Sparkles className="h-3.5 w-3.5 stroke-[2.5] text-[#FFD400]" />
            <span className="font-condensed text-[11px] font-black tracking-[0.16em] uppercase sm:text-xs">
              2.0s · THE INGREDIENTS
            </span>
          </div>

          <h2 className="font-display text-[clamp(2.1rem,3.8vw,3.4rem)] leading-[0.9] tracking-tight text-white uppercase comic-text-shadow-lg">
            CRUNCH.{' '}
            <span className="text-[#FFD400]">LAYER.</span>{' '}
            REPEAT.
          </h2>

          <p className="font-condensed mt-2 inline-block rounded-xl border-2 border-[#0A1024] bg-[#002361]/92 px-3 py-1.5 text-[clamp(0.92rem,1.35vw,1.2rem)] font-extrabold leading-tight tracking-wide text-[#FFD400] uppercase comic-shadow-sm">
            Golden crispy chicken. Fresh lettuce. Juicy tomatoes. Melted cheddar.
          </p>

          <p className="mt-1.5 hidden rounded-lg border-2 border-[#0A1024] bg-[#002361]/92 px-3 py-1 text-xs font-semibold italic text-white/95 comic-shadow-sm lg:inline-block">
            “Every layer brings something legendary.”
          </p>
        </div>

        {/* Mobile/Tablet Ingredient Tag Strip + Copy (Desktop uses precision SVG leader lines on BurgerViewport) */}
        <div className="act-02-mobile-chips flex flex-col gap-1.5 lg:hidden">
          <p className="self-start rounded-md border border-[#0A1024] bg-[#002361]/92 px-2.5 py-0.5 text-[11px] font-semibold italic text-white">
            “Every layer brings something legendary.”
          </p>
          <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
            {INGREDIENT_CALLOUTS.slice(0, 6).map((item) => (
              <div
                key={item.id}
                className="act-02-chip rounded-lg border-2 border-[#0A1024] bg-[#002361]/92 px-2.5 py-1.5 backdrop-blur-sm comic-shadow-sm"
              >
                <div className="flex items-center gap-1.5">
                  <span
                    className="h-2.5 w-2.5 shrink-0 rounded-full border border-[#0A1024]"
                    style={{ backgroundColor: item.accent }}
                  />
                  <span className="font-condensed truncate text-xs font-black tracking-wide text-white uppercase">
                    {item.label}
                  </span>
                </div>
                <p className="truncate text-[10px] font-medium text-[#FFD400]">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          SCROLL 3 — 4.0 SECONDS · THE FINAL CRAVING
          ============================================================ */}
      <section
        data-milestone="03"
        aria-label="Scroll 3: The Final Craving"
        className="act-panel-03 absolute inset-0 mx-auto flex max-w-[1520px] flex-col justify-between px-4 pt-[7.25rem] pb-4 opacity-0 sm:px-8 sm:pt-28 lg:flex-row lg:items-center lg:py-0"
      >
        {/* Left Finale Headline */}
        <div className="act-03-left max-w-md lg:max-w-[20.5vw]">
          <div className="mb-2 inline-flex items-center gap-2 rounded-full border-2 border-[#0A1024] bg-[#FFD400] px-3 py-0.5 text-[#0A1024] comic-shadow-sm">
            <Crown className="h-3.5 w-3.5 stroke-[2.6]" />
            <span className="font-condensed text-[11px] font-black tracking-[0.16em] uppercase sm:text-xs">
              4.0s · THE FINAL CRAVING
            </span>
          </div>

          <h2 className="font-display text-[clamp(2.4rem,4.7vw,4.75rem)] leading-[0.88] tracking-tight text-white uppercase comic-text-shadow-lg">
            BITE INTO{' '}
            <span className="inline-block text-[#FFD400] lg:block">GREATNESS.</span>
          </h2>

          <p className="font-condensed mt-2.5 inline-block rounded-xl border-2 border-[#0A1024] bg-[#002361]/92 px-3 py-1.5 text-[clamp(1rem,1.7vw,1.55rem)] font-extrabold leading-tight tracking-wide text-[#FF8A00] uppercase comic-shadow-sm">
            Two patties. One legendary burger.
          </p>

          <p className="mt-2 hidden rounded-lg border-2 border-[#0A1024] bg-[#002361]/92 px-3 py-1.5 text-sm font-semibold italic text-white comic-shadow-sm lg:inline-block">
            “Your cravings just found their king.”
          </p>
        </div>

        {/* Right Hero Price + Order CTA Card */}
        <div className="act-03-right flex flex-col items-stretch gap-3 sm:items-start lg:w-full lg:max-w-[20.5vw] lg:items-end">
          <div className="relative w-full rounded-2xl border-[3px] border-[#0A1024] bg-[#002361]/95 p-4 backdrop-blur-md comic-shadow-lg sm:p-6">
            {/* Pop-art corner ribbon */}
            <div className="absolute -top-3.5 right-4 rotate-2 rounded-md border-2 border-[#0A1024] bg-[#FF6B00] px-2.5 py-0.5 font-condensed text-xs font-black tracking-widest text-white uppercase comic-shadow-sm">
              HOT &amp; FRESH
            </div>

            <div className="flex items-end justify-between gap-4 border-b border-white/15 pb-2.5 sm:pb-4">
              <div>
                <p className="font-condensed text-xs font-extrabold tracking-[0.14em] text-[#FFD400] uppercase">
                  YOUR CRAVINGS JUST FOUND THEIR KING
                </p>
                <p className="font-display mt-0.5 text-xl tracking-wide text-white uppercase sm:text-2xl">
                  DOUBLE CRISPY
                </p>
              </div>
              <div className="text-right">
                <span className="font-display block text-[clamp(2.65rem,4.7vw,4.2rem)] leading-none text-[#FFD400] comic-text-shadow">
                  ₹499
                </span>
              </div>
            </div>

            <div className="mt-2.5 flex items-center justify-between text-xs font-semibold text-white/80 sm:text-sm">
              <span>2 Crispy Fillets · Melted Cheddar</span>
              <span className="font-condensed font-extrabold text-[#8CE94C] uppercase">
                IN STOCK
              </span>
            </div>

            {/* Interactive ORDER NOW -> CTA Button */}
            <div className="relative mt-3.5 sm:mt-4">
              <span
                aria-hidden="true"
                className="animate-pulse-ring pointer-events-none absolute inset-0 rounded-xl bg-[#FFD400]"
              />
              <button
                type="button"
                onClick={onOpenOrder}
                className={`${
                  isAct3Interactive ? 'pointer-events-auto' : 'pointer-events-none'
                } group relative flex w-full items-center justify-center gap-2.5 rounded-xl border-[3px] border-[#0A1024] bg-[#FFD400] px-6 py-3 font-display text-2xl tracking-wider text-[#0A1024] uppercase comic-shadow transition-all hover:-translate-y-1 hover:bg-[#ffe34d] active:translate-y-0.5 sm:py-4 sm:text-3xl`}
              >
                <span>ORDER NOW</span>
                <ArrowRight className="h-6 w-6 stroke-[3] transition-transform group-hover:translate-x-1.5" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
