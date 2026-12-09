import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowRight, Crown, Flame, Sparkles, Star } from 'lucide-react';
import { Footer } from '../components/Footer';
import { MENU_ITEMS, type MenuItem } from '../data/menuData';
import type { AppRoute } from '../hooks/useAppRouter';

interface MenuPageProps {
  onNavigate: (route: AppRoute) => void;
  onOrderItem: (item: MenuItem) => void;
}

export function MenuPage({ onNavigate, onOrderItem }: MenuPageProps) {
  const pageRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.menu-hero-in', {
        y: 26,
        opacity: 0,
        duration: 0.65,
        stagger: 0.09,
        ease: 'power3.out',
      });

      gsap.from('.menu-card-in', {
        y: 34,
        opacity: 0,
        duration: 0.65,
        stagger: 0.12,
        delay: 0.15,
        ease: 'power3.out',
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  const featured = MENU_ITEMS[0];
  const secondary = MENU_ITEMS.slice(1);

  return (
    <div
      ref={pageRef}
      className="relative min-h-screen overflow-hidden bg-[#003689] text-white"
    >
      <div className="halftone-dots pointer-events-none fixed inset-0 opacity-75" />
      <div className="comic-grunge-grain pointer-events-none fixed inset-0" />

      {/* HERO — THE MENU IS LOADED. */}
      <section className="relative overflow-hidden border-b-[3px] border-[#0A1024] pt-28 pb-14 sm:pt-32 sm:pb-16 lg:pt-36">
        <div className="comic-sunburst pointer-events-none absolute -top-40 left-1/2 h-[110vmax] w-[110vmax] -translate-x-1/2 opacity-55" />

        <div className="relative mx-auto max-w-[1400px] px-4 sm:px-8">
          <div className="menu-hero-in mb-4 inline-flex items-center gap-2 rounded-full border-2 border-[#0A1024] bg-[#FF6B00] px-4 py-1 text-white comic-shadow-sm">
            <Flame className="h-4 w-4 stroke-[2.5]" />
            <span className="font-condensed text-xs font-black tracking-[0.18em] uppercase">
              OUR MENU · MADE FRESH TO ORDER
            </span>
          </div>

          <h1 className="menu-hero-in font-display text-[clamp(3rem,8.5vw,6.8rem)] leading-[0.88] tracking-tight text-white uppercase comic-text-shadow-lg">
            THE MENU IS{' '}
            <span className="inline-block text-[#FFD400]">LOADED.</span>
          </h1>

          <p className="menu-hero-in font-condensed mt-4 inline-block rounded-xl border-2 border-[#0A1024] bg-[#002361]/92 px-4 py-2 text-[clamp(1.2rem,2.5vw,2rem)] font-extrabold italic tracking-wide text-[#FFD400] uppercase comic-shadow-sm">
            Big flavours. Bigger cravings.
          </p>
        </div>
      </section>

      {/* FEATURED BESTSELLER SPOTLIGHT + INDIVIDUAL BURGER CARDS */}
      <section className="relative py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[1400px] space-y-8 px-4 sm:px-8">
          {/* 01. FEATURED BESTSELLER HERO CARD */}
          <article className="menu-card-in group relative overflow-hidden rounded-3xl border-[3px] border-[#0A1024] bg-[#002361] comic-shadow-lg transition-transform duration-300 hover:-translate-y-1">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Large Burger Photography */}
              <div className="relative overflow-hidden border-b-[3px] border-[#0A1024] bg-[#003B8F] lg:col-span-6 lg:border-r-[3px] lg:border-b-0">
                <img
                  src={featured.image}
                  alt={featured.name}
                  className="h-72 w-full object-cover transition-transform duration-500 group-hover:scale-105 sm:h-96 lg:h-full lg:min-h-[400px]"
                />
                <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full border-2 border-[#0A1024] bg-[#FFD400] px-3.5 py-1 text-[#0A1024] comic-shadow-sm">
                  <Crown className="h-4 w-4 stroke-[2.6]" />
                  <span className="font-condensed text-xs font-black tracking-widest uppercase">
                    {featured.badge}
                  </span>
                </div>
                <div className="absolute right-4 bottom-4 rounded-xl border-2 border-[#0A1024] bg-[#0A1024]/90 px-3 py-1 font-display text-xl text-[#FFD400]">
                  #{featured.number}
                </div>
              </div>

              {/* Details & Prominent ₹499 CTA */}
              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6 lg:p-10">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-md border border-[#0A1024] bg-[#FF6B00] px-2.5 py-0.5 font-condensed text-xs font-black tracking-wider text-white uppercase">
                      #1 HOUSE FAVORITE
                    </span>
                    <span className="inline-flex items-center gap-1 font-condensed text-xs font-extrabold tracking-wider text-[#FFD400] uppercase">
                      <Star className="h-3.5 w-3.5 fill-[#FFD400]" /> CROWN CRUNCH SIGNATURE
                    </span>
                  </div>

                  <h2 className="font-display mt-3 text-[clamp(2.1rem,3.6vw,3.3rem)] leading-[0.94] text-white uppercase comic-text-shadow">
                    {featured.number}. {featured.name}
                  </h2>

                  <p className="mt-3 text-sm leading-relaxed text-white/85 sm:text-base">
                    {featured.description}
                  </p>

                  <ul className="mt-5 flex flex-wrap gap-2">
                    {featured.ingredients.map((ing) => (
                      <li
                        key={ing}
                        className="rounded-lg border-2 border-[#0A1024] bg-[#003689] px-3 py-1 font-condensed text-xs font-black tracking-wide text-white uppercase"
                      >
                        {ing}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 flex flex-col gap-4 border-t border-white/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <span className="font-condensed block text-xs font-extrabold tracking-[0.18em] text-[#FFD400] uppercase">
                      SIGNATURE PRICE
                    </span>
                    <span className="font-display text-5xl leading-none text-[#FFD400] comic-text-shadow">
                      {featured.priceLabel}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOrderItem(featured)}
                    className="group/btn inline-flex items-center justify-center gap-2.5 rounded-xl border-[3px] border-[#0A1024] bg-[#FFD400] px-7 py-3.5 font-display text-2xl tracking-wider text-[#0A1024] uppercase comic-shadow transition-all hover:-translate-y-0.5 hover:bg-[#ffe34d] active:translate-y-0"
                  >
                    <span>Order Now</span>
                    <ArrowRight className="h-6 w-6 stroke-[2.75] transition-transform group-hover/btn:translate-x-1.5" />
                  </button>
                </div>
              </div>
            </div>
          </article>

          {/* 02 & 03 — INDIVIDUAL PRODUCT CARDS */}
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {secondary.map((item) => (
              <article
                key={item.id}
                className="menu-card-in group flex flex-col overflow-hidden rounded-3xl border-[3px] border-[#0A1024] bg-[#002361] comic-shadow-lg transition-transform duration-300 hover:-translate-y-1.5"
              >
                <div className="relative overflow-hidden border-b-[3px] border-[#0A1024] bg-[#003B8F]">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full border-2 border-[#0A1024] bg-white px-3 py-1 text-[#0A1024] comic-shadow-sm">
                    <Sparkles className="h-3.5 w-3.5 text-[#FF6B00]" />
                    <span className="font-condensed text-xs font-black tracking-widest uppercase">
                      {item.badge}
                    </span>
                  </div>
                  <div className="absolute right-4 bottom-4 rounded-xl border-2 border-[#0A1024] bg-[#0A1024]/90 px-3 py-1 font-display text-lg text-[#FFD400]">
                    #{item.number}
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <h3 className="font-display text-[clamp(1.75rem,2.6vw,2.4rem)] leading-[0.95] text-white uppercase comic-text-shadow">
                      {item.number}. {item.name}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-white/85 sm:text-base">
                      {item.description}
                    </p>

                    <ul className="mt-4 flex flex-wrap gap-1.5">
                      {item.ingredients.map((ing) => (
                        <li
                          key={ing}
                          className="rounded-md border border-[#0A1024] bg-[#003689] px-2.5 py-0.5 font-condensed text-xs font-black tracking-wide text-[#FFD400] uppercase"
                        >
                          {ing}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex flex-col gap-3.5 border-t border-white/15 pt-5 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <span className="font-condensed block text-[11px] font-extrabold tracking-[0.16em] text-white/60 uppercase">
                        PRICE
                      </span>
                      <span className="inline-block rounded-lg border-2 border-[#0A1024] bg-[#003689] px-3 py-1 font-condensed text-base font-black tracking-wide text-[#FFD400] uppercase">
                        {item.priceLabel}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onOrderItem(item)}
                      className="group/btn inline-flex items-center justify-center gap-2 rounded-xl border-[3px] border-[#0A1024] bg-[#FF6B00] px-5 py-3 font-display text-xl tracking-wider text-white uppercase comic-shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#ff7e1f] active:translate-y-0"
                    >
                      <span>Order Now</span>
                      <ArrowRight className="h-5 w-5 stroke-[2.75] transition-transform group-hover/btn:translate-x-1" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Footer onNavigate={onNavigate} onOrderSignature={() => onOrderItem(featured)} />
    </div>
  );
}
