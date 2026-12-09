import { ArrowLeft, ArrowRight } from 'lucide-react';

interface TimelineArrowsProps {
  canGoPrev: boolean;
  canGoNext: boolean;
  onPrev: () => void;
  onNext: () => void;
}

export function TimelineArrows({
  canGoPrev,
  canGoNext,
  onPrev,
  onNext,
}: TimelineArrowsProps) {
  const baseButtonClasses =
    'pointer-events-auto group absolute top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-[#0A1024]/45 text-white backdrop-blur-md shadow-[0_8px_24px_rgba(0,0,0,0.35)] transition-all duration-200 hover:scale-110 hover:border-white/45 hover:bg-[#0A1024]/70 active:scale-95 disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:scale-100 disabled:hover:border-white/25 disabled:hover:bg-[#0A1024]/45 sm:h-11 sm:w-11 lg:h-12 lg:w-12';

  return (
    <div className="pointer-events-none fixed inset-0 z-30">
      <div className="relative mx-auto h-full w-full max-w-[1520px]">
        {/* Left Arrow (<-) */}
        <button
          type="button"
          aria-label="Previous milestone"
          disabled={!canGoPrev}
          onMouseDown={(e) => e.preventDefault()}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            if (canGoPrev) onPrev();
          }}
          className={`${baseButtonClasses} left-2.5 sm:left-4 lg:left-[24%]`}
        >
          <ArrowLeft
            strokeWidth={1.6}
            className="h-5 w-5 text-white transition-transform duration-200 group-hover:-translate-x-0.5 group-disabled:translate-x-0"
          />
        </button>

        {/* Right Arrow (->) */}
        <button
          type="button"
          aria-label="Next milestone"
          disabled={!canGoNext}
          onMouseDown={(e) => e.preventDefault()}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            if (canGoNext) onNext();
          }}
          className={`${baseButtonClasses} right-2.5 sm:right-4 lg:right-[24%]`}
        >
          <ArrowRight
            strokeWidth={1.6}
            className="h-5 w-5 text-white transition-transform duration-200 group-hover:translate-x-0.5 group-disabled:translate-x-0"
          />
        </button>
      </div>
    </div>
  );
}
