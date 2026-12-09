import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Award, Crown, Flame, Leaf, Sparkles, UtensilsCrossed } from 'lucide-react';
import { Footer } from '../components/Footer';
import type { AppRoute } from '../hooks/useAppRouter';

gsap.registerPlugin(ScrollTrigger);

interface AboutPageProps {
  onNavigate: (route: AppRoute) => void;
  onOrderSignature: () => void;
}

const SPECIAL_PILLARS = [
  {
    number: '01',
    title: 'Freshly prepared ingredients',
    copy: 'Crisp curled lettuce, thick-sliced vine tomatoes, and chilled sauces prepped every morning before service.',
    icon: Leaf,
    accent: '#8CE94C',
  },
  {
    number: '02',
    title: 'Signature crispy chicken burgers',
    copy: 'Buttermilk-brined chicken fillets hand-dredged in seasoned crunch flour and fried golden to order.',
    icon: Flame,
    accent: '#FF6B00',
  },
  {
    number: '03',
    title: 'Generous portions',
    copy: 'Tall sesame crowns, thick meaty patties, and real melted cheddar slices that satisfy serious hunger.',
    icon: UtensilsCrossed,
    accent: '#FFD400',
  },
  {
    number: '04',
    title: 'Quality and flavour in every bite',
    copy: 'Zero soggy shortcuts—balanced heat, creamy sauce, crunch, and fresh snap engineered into every layer.',
    icon: Award,
    accent: '#FFFFFF',
  },
];

export function AboutPage({ onNavigate, onOrderSignature }: AboutPageProps) {
  const pageRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.about-hero-in', {
        y: 28,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power3.out',
      });

      gsap.utils.toArray<HTMLElement>('.about-reveal').forEach((el) => {
        gsap.from(el, {
          y: 34,
          opacity: 0,
          duration: 0.65,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            once: true,
          },
        });
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={pageRef}
      className="relative min-h-screen overflow-hidden bg-[#003689] text-white"
    >
      <div className="halftone-dots pointer-events-none fixed inset-0 opacity-75" />
      <div className="comic-grunge-grain pointer-events-none fixed inset-0" />

      {/* HERO — MORE THAN JUST A BURGER. */}
      <section className="relative overflow-hidden border-b-[3px] border-[#0A1024] pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24">
        <div className="comic-sunburst pointer-events-none absolute -top-40 left-1/2 h-[120vmax] w-[120vmax] -translate-x-1/2 opacity-60" />

        <div className="relative mx-auto max-w-[1400px] px-4 sm:px-8">
          <div className="about-hero-in mb-4 inline-flex items-center gap-2 rounded-full border-2 border-[#0A1024] bg-[#FFD400] px-4 py-1 text-[#0A1024] comic-shadow-sm">
            <Crown className="h-4 w-4 stroke-[2.6]" />
            <span className="font-condensed text-xs font-black tracking-[0.18em] uppercase">
              ABOUT THE CAFE · CROWN CRUNCH
            </span>
          </div>

          <h1 className="about-hero-in font-display max-w-4xl text-[clamp(3rem,8.5vw,6.8rem)] leading-[0.88] tracking-tight text-white uppercase comic-text-shadow-lg">
            MORE THAN JUST A{' '}
            <span className="inline-block text-[#FFD400]">BURGER.</span>
          </h1>

          <p className="about-hero-in font-condensed mt-5 inline-block rounded-xl border-2 border-[#0A1024] bg-[#002361]/92 px-4 py-2 text-[clamp(1.2rem,2.6vw,2.1rem)] font-extrabold italic tracking-wide text-[#FFD400] uppercase comic-shadow-sm">
            Good food. Great vibes. Unforgettable bites.
          </p>
        </div>
      </section>

      {/* SECTION 1 — OUR STORY */}
      <section className="about-reveal relative py-14 sm:py-20">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-8 px-4 sm:px-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full border-2 border-[#0A1024] bg-[#FF6B00] px-3.5 py-1 font-condensed text-xs font-black tracking-[0.16em] text-white uppercase comic-shadow-sm">
              <Sparkles className="h-3.5 w-3.5" /> SECTION 01 · OUR STORY
            </span>

            <h2 className="font-display mt-4 text-[clamp(2.3rem,4.5vw,3.9rem)] leading-[0.92] text-white uppercase comic-text-shadow">
              BUILT AROUND <span className="text-[#FFD400]">BOLD CRUNCH</span> &amp; REAL CRAFT.
            </h2>

            <div className="mt-5 space-y-4 rounded-2xl border-[3px] border-[#0A1024] bg-[#002361]/92 p-6 text-base leading-relaxed text-white/90 comic-shadow sm:text-lg">
              <p>
                Crown Crunch started with one obsession: building a cafe around fresh ingredients,
                shatter-crispy food, bold flavours, and unforgettable shared table experiences.
              </p>
              <p className="text-[#FFD400] font-semibold">
                Every fillet is hand-breaded to order, stacked onto warm toasted sesame buns, and
                served hot in a space buzzing with electric energy.
              </p>
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
              {['HAND-BREADED DAILY', '100% REAL FILLETS', 'SERVED PIPING HOT'].map((pill) => (
                <span
                  key={pill}
                  className="rounded-lg border-2 border-[#0A1024] bg-white px-3 py-1 font-condensed text-xs font-black tracking-wider text-[#0A1024] uppercase comic-shadow-sm"
                >
                  {pill}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative rounded-3xl border-[3px] border-[#0A1024] bg-[#002361] p-2.5 comic-shadow-lg">
              <div className="absolute -top-4 right-5 z-10 rotate-2 rounded-lg border-2 border-[#0A1024] bg-[#FFD400] px-3.5 py-1 font-condensed text-xs font-black tracking-widest text-[#0A1024] uppercase comic-shadow-sm">
                FRESH OUT OF THE FRYER
              </div>
              <img
                src="/images/kitchen-craft.webp"
                alt="Freshly breaded crispy chicken and vibrant burger ingredients inside the Crown Crunch kitchen"
                className="aspect-video w-full rounded-2xl border-2 border-[#0A1024] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2 — WHAT MAKES US SPECIAL */}
      <section className="about-reveal relative border-y-[3px] border-[#0A1024] bg-[#002361]/75 py-14 sm:py-20">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
          <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="inline-block rounded-full border-2 border-[#0A1024] bg-white px-3.5 py-1 font-condensed text-xs font-black tracking-[0.16em] text-[#0A1024] uppercase comic-shadow-sm">
                SECTION 02 · WHAT MAKES US SPECIAL
              </span>
              <h2 className="font-display mt-3 text-[clamp(2.3rem,4.5vw,3.8rem)] leading-[0.92] text-white uppercase comic-text-shadow">
                NO COMPROMISE ON <span className="text-[#FFD400]">THE CRUNCH.</span>
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SPECIAL_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <article
                  key={pillar.number}
                  className="group relative flex flex-col justify-between rounded-2xl border-[3px] border-[#0A1024] bg-[#003689] p-6 comic-shadow transition-transform duration-200 hover:-translate-y-1.5"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span
                        className="flex h-11 w-11 items-center justify-center rounded-xl border-2 border-[#0A1024] text-[#0A1024] comic-shadow-sm"
                        style={{ backgroundColor: pillar.accent }}
                      >
                        <Icon className="h-5 w-5 stroke-[2.5]" />
                      </span>
                      <span className="font-display text-3xl text-[#FFD400]/90 comic-text-shadow">
                        {pillar.number}
                      </span>
                    </div>

                    <h3 className="font-condensed mt-5 text-2xl font-black leading-tight text-white uppercase">
                      {pillar.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-white/85">{pillar.copy}</p>
                  </div>

                  <div
                    className="mt-5 h-1.5 w-14 rounded-full border border-[#0A1024]"
                    style={{ backgroundColor: pillar.accent }}
                  />
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 3 — OUR VIBE */}
      <section className="about-reveal relative py-14 sm:py-20">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
          <div className="mb-8 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <span className="inline-block rounded-full border-2 border-[#0A1024] bg-[#FFD400] px-3.5 py-1 font-condensed text-xs font-black tracking-[0.16em] text-[#0A1024] uppercase comic-shadow-sm">
                SECTION 03 · OUR VIBE
              </span>
              <h2 className="font-display mt-3 text-[clamp(2.4rem,4.8vw,4.2rem)] leading-[0.9] text-white uppercase comic-text-shadow">
                ELECTRIC ENERGY IN <span className="text-[#FF8A00]">EVERY CORNER.</span>
              </h2>
            </div>
            <p className="max-w-md rounded-xl border-2 border-[#0A1024] bg-[#002361]/92 px-4 py-2.5 text-sm font-medium text-white/90 comic-shadow-sm sm:text-base">
              Pop-art walls, sizzling open fryers, loud playlists, and booths built for big bites.
            </p>
          </div>

          <div className="relative overflow-hidden rounded-3xl border-[3px] border-[#0A1024] bg-[#002361] p-2.5 comic-shadow-lg sm:p-3.5">
            <img
              src="/images/cafe-vibe.webp"
              alt="Buzzing Crown Crunch pop-art burger cafe interior with electric blue walls, yellow booths, and glowing open kitchen"
              className="aspect-[16/9] max-h-[620px] w-full rounded-2xl border-2 border-[#0A1024] object-cover"
            />

            {/* Comic Pop Stickers */}
            <div className="pointer-events-none absolute top-6 left-6 hidden -rotate-3 rounded-xl border-2 border-[#0A1024] bg-[#FF6B00] px-4 py-2 font-display text-xl tracking-wide text-white uppercase comic-shadow sm:block">
              LOUD CRUNCH ENERGY!
            </div>
            <div className="pointer-events-none absolute right-6 bottom-6 rotate-2 rounded-xl border-2 border-[#0A1024] bg-[#FFD400] px-4 py-2 font-condensed text-sm font-black tracking-widest text-[#0A1024] uppercase comic-shadow">
              DINE IN · TAKEAWAY · DELIVERY
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4 — BRAND STATEMENT */}
      <section className="about-reveal relative overflow-hidden border-t-[3px] border-[#0A1024] bg-[#002361] py-16 text-center sm:py-24">
        <div className="comic-sunburst pointer-events-none absolute inset-0 opacity-75" />

        <div className="relative mx-auto max-w-5xl px-4 sm:px-8">
          <h2 className="font-display text-[clamp(2.8rem,7.2vw,5.8rem)] leading-[0.88] tracking-tight text-white uppercase comic-text-shadow-lg">
            GOOD FOOD.{' '}
            <span className="text-[#FFD400]">LOUD FLAVOURS.</span>{' '}
            <span className="text-[#FF8A00]">BIG ENERGY.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-base font-medium text-white/85 sm:text-lg">
            Ready to taste why everyone keeps coming back for that double crispy crunch?
          </p>

          <button
            type="button"
            onClick={() => onNavigate('/menu')}
            className="group mt-8 inline-flex items-center gap-3 rounded-2xl border-[3px] border-[#0A1024] bg-[#FFD400] px-8 py-4 font-display text-2xl tracking-wider text-[#0A1024] uppercase comic-shadow-lg transition-all hover:-translate-y-1 hover:bg-[#ffe34d] active:translate-y-0 sm:text-3xl"
          >
            <span>Explore Our Menu</span>
            <ArrowRight className="h-7 w-7 stroke-[2.75] transition-transform group-hover:translate-x-1.5" />
          </button>
        </div>
      </section>

      <Footer onNavigate={onNavigate} onOrderSignature={onOrderSignature} />
    </div>
  );
}
