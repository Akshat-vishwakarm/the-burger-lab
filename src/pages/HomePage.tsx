import { useCallback, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { BurgerViewport } from '../components/BurgerViewport';
import { StoryOverlays } from '../components/StoryOverlays';
import { TimelineArrows } from '../components/TimelineArrows';
import type { EngineMode } from '../hooks/useBurgerVideoEngine';
import { SCROLL_MILESTONES, getActiveMilestoneIndex } from '../lib/timelineMapping';

gsap.registerPlugin(ScrollTrigger);

interface HomePageProps {
  canvasRef: React.RefObject<HTMLCanvasElement | null>;
  fallbackVideoRef: React.RefObject<HTMLVideoElement | null>;
  engineMode: EngineMode;
  progress: number;
  pendingMilestone: number | null;
  isOrderOpen: boolean;
  onProgressChange: (p: number) => void;
  onPendingMilestoneChange: (idx: number | null) => void;
  drawAtProgress: (progress: number, force?: boolean) => void;
  onOpenOrder: () => void;
  registerScrollHandler: (handler: (targetProgress: number, milestoneIdx?: number) => void) => void;
}

export function HomePage({
  canvasRef,
  fallbackVideoRef,
  engineMode,
  progress,
  pendingMilestone,
  isOrderOpen,
  onProgressChange,
  onPendingMilestoneChange,
  drawAtProgress,
  onOpenOrder,
  registerScrollHandler,
}: HomePageProps) {
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const pinnedStageRef = useRef<HTMLDivElement | null>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const progressRef = useRef<number>(0);
  const pendingMilestoneRef = useRef<number | null>(null);

  // Immediately draw frame 0 onto the freshly mounted canvas when returning to Home
  useEffect(() => {
    onProgressChange(0);
    drawAtProgress(0, true);
  }, [drawAtProgress, onProgressChange]);

  // Initialize Lenis smooth scroll + GSAP ScrollTrigger pinned 4-second, 3-milestone timeline
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    const onLenisScroll = () => ScrollTrigger.update();
    lenis.on('scroll', onLenisScroll);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: scrollContainerRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.35,
          pin: pinnedStageRef.current,
          pinSpacing: false,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const p = self.progress;
            progressRef.current = p;
            onProgressChange(p);
            drawAtProgress(p);
          },
        },
      });

      // 4.0-unit timeline directly matching the 4.0s burger video:
      // Scroll 1 -> 0.0s (THE BIG INTRO)
      // Scroll 2 -> 2.0s (THE INGREDIENTS)
      // Scroll 3 -> 4.0s (THE FINAL CRAVING)
      tl.fromTo(
        '.act-01-left',
        { autoAlpha: 1, x: 0, y: 0, scale: 1 },
        { autoAlpha: 0, x: -50, y: -10, scale: 0.96, duration: 0.48, ease: 'power2.in' },
        1.05,
      )
        .fromTo(
          '.act-01-right',
          { autoAlpha: 1, x: 0, y: 0 },
          { autoAlpha: 0, x: 50, y: 10, duration: 0.48, ease: 'power2.in' },
          1.05,
        )
        .to('.act-panel-01', { autoAlpha: 0, duration: 0.12 }, 1.48)

        // Scroll 2: THE INGREDIENTS (active and centered around 2.0s)
        .fromTo('.act-panel-02', { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.2 }, 1.45)
        .fromTo(
          '.act-02-head',
          { autoAlpha: 0, y: -26, x: -32 },
          { autoAlpha: 1, y: 0, x: 0, duration: 0.42, ease: 'power3.out' },
          1.48,
        )
        .fromTo(
          '.act-02-chip',
          { autoAlpha: 0, y: 16, scale: 0.92 },
          { autoAlpha: 1, y: 0, scale: 1, stagger: 0.05, duration: 0.28, ease: 'back.out(1.25)' },
          1.56,
        )
        .to(
          '.act-02-head',
          { autoAlpha: 0, y: -22, x: -32, duration: 0.36, ease: 'power2.in' },
          2.84,
        )
        .to(
          '.act-02-chip',
          { autoAlpha: 0, y: 14, stagger: 0.03, duration: 0.22 },
          2.84,
        )
        .to('.act-panel-02', { autoAlpha: 0, duration: 0.12 }, 3.12)

        // Scroll 3: THE FINAL CRAVING (smoothly reveals into 4.0s landmark)
        .fromTo('.act-panel-03', { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.2 }, 3.12)
        .fromTo(
          '.act-03-left',
          { autoAlpha: 0, x: -55, scale: 0.93 },
          { autoAlpha: 1, x: 0, scale: 1, duration: 0.48, ease: 'power3.out' },
          3.16,
        )
        .fromTo(
          '.act-03-right',
          { autoAlpha: 0, x: 55, scale: 0.9, y: 20 },
          { autoAlpha: 1, x: 0, scale: 1, y: 0, duration: 0.5, ease: 'back.out(1.3)' },
          3.2,
        )
        .to('.act-panel-03', { autoAlpha: 1, duration: 0.3 }, 3.7);
    }, scrollContainerRef);

    const clearPendingOnManualInput = () => {
      if (pendingMilestoneRef.current !== null) {
        pendingMilestoneRef.current = null;
        onPendingMilestoneChange(null);
      }
    };
    window.addEventListener('wheel', clearPendingOnManualInput, { passive: true });
    window.addEventListener('touchstart', clearPendingOnManualInput, { passive: true });

    return () => {
      window.removeEventListener('wheel', clearPendingOnManualInput);
      window.removeEventListener('touchstart', clearPendingOnManualInput);
      ctx.revert();
      gsap.ticker.remove(tick);
      lenis.off('scroll', onLenisScroll);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [drawAtProgress, onPendingMilestoneChange, onProgressChange]);

  // Pause Lenis scroll cleanly while order modal is open
  useEffect(() => {
    if (!lenisRef.current) return;
    if (isOrderOpen) {
      lenisRef.current.stop();
    } else {
      lenisRef.current.start();
    }
  }, [isOrderOpen]);

  const handleScrollToProgress = useCallback(
    (targetProgress: number, milestoneIdx?: number) => {
      const container = scrollContainerRef.current;
      if (!container) return;
      const clamped = Math.max(0, Math.min(1, targetProgress));
      const maxScroll = Math.max(1, container.scrollHeight - window.innerHeight);
      const targetY = container.offsetTop + clamped * maxScroll;

      if (typeof milestoneIdx === 'number') {
        pendingMilestoneRef.current = milestoneIdx;
        onPendingMilestoneChange(milestoneIdx);
      }

      if (lenisRef.current) {
        lenisRef.current.scrollTo(targetY, {
          duration: 0.95,
          onComplete: () => {
            pendingMilestoneRef.current = null;
            onPendingMilestoneChange(null);
          },
        });
      } else {
        window.scrollTo({ top: targetY, behavior: 'smooth' });
        pendingMilestoneRef.current = null;
        onPendingMilestoneChange(null);
      }
    },
    [onPendingMilestoneChange],
  );

  useEffect(() => {
    registerScrollHandler(handleScrollToProgress);
  }, [handleScrollToProgress, registerScrollHandler]);

  const stepMilestone = useCallback(
    (delta: -1 | 1) => {
      const baseIdx =
        pendingMilestoneRef.current ?? getActiveMilestoneIndex(progressRef.current);
      const nextIdx = Math.max(0, Math.min(SCROLL_MILESTONES.length - 1, baseIdx + delta));
      if (nextIdx === baseIdx) return;
      handleScrollToProgress(SCROLL_MILESTONES[nextIdx].anchorProgress, nextIdx);
    },
    [handleScrollToProgress],
  );

  // Keyboard navigation using Left and Right arrow keys
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isOrderOpen) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }

      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        stepMilestone(-1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        stepMilestone(1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOrderOpen, stepMilestone]);

  const handleFallbackReady = useCallback(() => {
    drawAtProgress(progress, true);
  }, [drawAtProgress, progress]);

  const effectiveMilestoneIdx = pendingMilestone ?? getActiveMilestoneIndex(progress);
  const canGoPrev = effectiveMilestoneIdx > 0;
  const canGoNext = effectiveMilestoneIdx < SCROLL_MILESTONES.length - 1;

  return (
    <main ref={scrollContainerRef} className="relative h-[420vh] w-full">
      <div ref={pinnedStageRef} className="relative h-screen w-full overflow-hidden">
        <BurgerViewport
          canvasRef={canvasRef}
          fallbackVideoRef={fallbackVideoRef}
          engineMode={engineMode}
          progress={progress}
          onFallbackReady={handleFallbackReady}
        />

        <StoryOverlays
          progress={progress}
          onScrollTo={(anchor) =>
            handleScrollToProgress(
              anchor,
              SCROLL_MILESTONES.findIndex((m) => m.anchorProgress === anchor),
            )
          }
          onOpenOrder={onOpenOrder}
        />

        <TimelineArrows
          canGoPrev={canGoPrev}
          canGoNext={canGoNext}
          onPrev={() => stepMilestone(-1)}
          onNext={() => stepMilestone(1)}
        />
      </div>
    </main>
  );
}
