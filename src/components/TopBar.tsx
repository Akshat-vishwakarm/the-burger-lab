import { Crown, Flame, ShoppingBag } from 'lucide-react';
import type { AppRoute } from '../hooks/useAppRouter';
import {
  SCROLL_MILESTONES,
  formatTimecode,
  getActiveMilestoneIndex,
} from '../lib/timelineMapping';

interface TopBarProps {
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute) => void;
  progress: number;
  loadPercent: number;
  isDecodedReady: boolean;
  onSelectMilestone: (anchorProgress: number) => void;
  onOpenOrder: () => void;
}

const NAV_LINKS: Array<{ label: string; route: AppRoute }> = [
  { label: 'Home', route: '/' },
  { label: 'About', route: '/about' },
  { label: 'Menu', route: '/menu' },
];

export function TopBar({
  currentRoute,
  onNavigate,
  progress,
  loadPercent,
  isDecodedReady,
  onSelectMilestone,
  onOpenOrder,
}: TopBarProps) {
  const isHome = currentRoute === '/';
  const activeIdx = getActiveMilestoneIndex(progress);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-6 sm:pt-4">
      <div className="mx-auto flex max-w-[1520px] items-center justify-between gap-2.5">
        {/* Brand Crest */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/');
          }}
          className="pointer-events-auto group flex items-center gap-2.5 rounded-xl border-2 border-[#0A1024] bg-[#FFD400] px-3 py-1.5 text-[#0A1024] comic-shadow-sm transition-transform hover:-translate-y-0.5 active:translate-y-0"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#0A1024] text-[#FFD400]">
            <Crown className="h-4 w-4 stroke-[2.5]" />
          </span>
          <div className="text-left leading-none">
            <span className="font-display block text-base tracking-wide sm:text-lg">
              CROWN CRUNCH
            </span>
            <span className="font-condensed hidden text-[10px] font-bold tracking-[0.18em] text-[#0A1024]/80 uppercase sm:block">
              DOUBLE CRISPY EDITION
            </span>
          </div>
        </a>

        {/* Consistent Desktop Navigation Pill + Integrated Story Scrubber on Home */}
        <nav
          aria-label="Primary Navigation"
          className="pointer-events-auto hidden items-center gap-1 rounded-full border-2 border-[#0A1024] bg-[#002361]/92 px-2 py-1.5 backdrop-blur-md comic-shadow-sm lg:flex"
        >
          {NAV_LINKS.map((item) => {
            const active = currentRoute === item.route;
            return (
              <a
                key={item.route}
                href={item.route}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.route);
                }}
                aria-current={active ? 'page' : undefined}
                className={`rounded-full px-4 py-1 font-condensed text-xs font-black tracking-wider uppercase transition-all ${
                  active
                    ? 'bg-[#FFD400] text-[#0A1024] scale-[1.03]'
                    : 'text-white/85 hover:bg-white/10 hover:text-white'
                }`}
              >
                {item.label}
              </a>
            );
          })}

          {/* On Home page, show compact 0s / 2s / 4s scrubber inside the same sleek single-row pill */}
          {isHome && (
            <div className="ml-1 flex items-center gap-1 border-l border-white/20 pl-2">
              {SCROLL_MILESTONES.map((m, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => onSelectMilestone(m.anchorProgress)}
                    title={`${m.shortLabel} (${m.timestampLabel})`}
                    className={`rounded-full px-2.5 py-0.5 font-condensed text-[11px] font-extrabold tracking-wider uppercase transition-all ${
                      isActive
                        ? 'bg-[#FF6B00] text-white'
                        : 'text-white/70 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    {m.timestampLabel}
                  </button>
                );
              })}
              <span className="ml-1 flex items-center gap-1 pr-1.5 font-condensed text-xs font-bold tabular-nums text-[#FFD400]">
                <Flame className="h-3.5 w-3.5 text-[#FF6B00]" />
                <span>{formatTimecode(progress)}</span>
                <span className="text-white/40">/ 4.0s</span>
              </span>
            </div>
          )}
        </nav>

        {/* Right Side: Stream Status (on Home) + Consistent Order Now CTA */}
        <div className="pointer-events-auto flex items-center gap-2">
          {isHome && !isDecodedReady && (
            <div className="hidden items-center gap-2 rounded-full border-2 border-[#0A1024] bg-[#002361]/90 px-3 py-1.5 font-condensed text-xs font-bold tracking-wider text-white sm:flex">
              <span className="h-2 w-2 animate-ping rounded-full bg-[#FFD400]" />
              <span>BUFFERING {loadPercent}%</span>
            </div>
          )}

          <button
            type="button"
            onClick={onOpenOrder}
            className="group flex items-center gap-2 rounded-xl border-2 border-[#0A1024] bg-[#FF6B00] px-3.5 py-2 font-condensed text-sm font-black tracking-wider text-white uppercase comic-shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#ff7e1f] active:translate-y-0 sm:px-4 sm:text-base"
          >
            <ShoppingBag className="h-4 w-4 transition-transform group-hover:rotate-[-8deg]" />
            <span>ORDER NOW</span>
            <span className="hidden rounded bg-[#FFD400] px-1.5 py-0.5 text-xs font-black text-[#0A1024] sm:inline-block">
              ₹499
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Compact Navigation + Home Milestone Bar */}
      <div className="mx-auto mt-2 flex max-w-md flex-col gap-1.5 lg:hidden">
        <nav
          aria-label="Mobile Navigation"
          className="pointer-events-auto flex items-center justify-center gap-1 rounded-full border-2 border-[#0A1024] bg-[#002361]/92 px-1.5 py-1 backdrop-blur-md comic-shadow-sm"
        >
          {NAV_LINKS.map((item) => {
            const active = currentRoute === item.route;
            return (
              <a
                key={item.route}
                href={item.route}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.route);
                }}
                aria-current={active ? 'page' : undefined}
                className={`flex-1 rounded-full py-0.5 text-center font-condensed text-xs font-black tracking-wider uppercase transition-colors ${
                  active ? 'bg-[#FFD400] text-[#0A1024]' : 'text-white/85 hover:text-white'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {isHome && (
          <div className="flex items-center gap-1.5 px-1">
            {SCROLL_MILESTONES.map((m, idx) => {
              const fill = Math.max(
                0,
                Math.min(
                  100,
                  ((progress - m.startProgress) / (m.endProgress - m.startProgress)) * 100,
                ),
              );
              return (
                <button
                  key={m.id}
                  type="button"
                  aria-label={`Jump to ${m.shortLabel} (${m.timestampLabel})`}
                  onClick={() => onSelectMilestone(m.anchorProgress)}
                  className="pointer-events-auto relative h-1.5 flex-1 overflow-hidden rounded-full border border-[#0A1024] bg-[#002361]/80"
                >
                  <span
                    className={`block h-full transition-colors ${
                      idx === activeIdx ? 'bg-[#FFD400]' : 'bg-[#FF6B00]'
                    }`}
                    style={{ width: `${fill}%` }}
                  />
                </button>
              );
            })}
          </div>
        )}
      </div>
    </header>
  );
}
