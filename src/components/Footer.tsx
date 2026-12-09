import { ArrowRight, Crown, Flame } from 'lucide-react';
import type { AppRoute } from '../hooks/useAppRouter';

interface FooterProps {
  onNavigate: (route: AppRoute) => void;
  onOrderSignature: () => void;
}

export function Footer({ onNavigate, onOrderSignature }: FooterProps) {
  return (
    <footer className="relative overflow-hidden border-t-[3px] border-[#0A1024] bg-[#001B4D] text-white">
      <div className="halftone-dots pointer-events-none absolute inset-0 opacity-45" />

      <div className="relative mx-auto flex max-w-[1400px] flex-col items-start justify-between gap-8 px-4 py-10 sm:px-8 lg:flex-row lg:items-center">
        <div>
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="inline-flex items-center gap-2.5 rounded-xl border-2 border-[#0A1024] bg-[#FFD400] px-3.5 py-1.5 text-[#0A1024] comic-shadow-sm transition-transform hover:-translate-y-0.5"
          >
            <Crown className="h-4 w-4 stroke-[2.5]" />
            <span className="font-display text-lg tracking-wide">CROWN CRUNCH</span>
          </button>
          <p className="font-condensed mt-3 text-lg font-extrabold tracking-wider text-[#FFD400] uppercase">
            GOOD FOOD. LOUD FLAVOURS. BIG ENERGY.
          </p>
          <p className="mt-1 text-sm text-white/70">
            Freshly fried to shatter-crisp perfection. Always hot. Always loud.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {(
            [
              { label: 'Home', route: '/' },
              { label: 'About', route: '/about' },
              { label: 'Menu', route: '/menu' },
            ] as const
          ).map((link) => (
            <button
              key={link.route}
              type="button"
              onClick={() => onNavigate(link.route)}
              className="rounded-xl border-2 border-[#0A1024] bg-[#003689] px-4 py-2 font-condensed text-sm font-black tracking-wider text-white uppercase comic-shadow-sm transition-transform hover:-translate-y-0.5 hover:bg-[#0044a8]"
            >
              {link.label}
            </button>
          ))}

          <button
            type="button"
            onClick={onOrderSignature}
            className="inline-flex items-center gap-2 rounded-xl border-2 border-[#0A1024] bg-[#FF6B00] px-5 py-2 font-condensed text-sm font-black tracking-wider text-white uppercase comic-shadow-sm transition-transform hover:-translate-y-0.5 hover:bg-[#ff7e1f]"
          >
            <Flame className="h-4 w-4" />
            <span>Order ₹499 King</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
