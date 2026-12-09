import { useEffect, useState } from 'react';
import { CheckCircle2, Crown, Flame, Minus, Plus, Sparkles, X } from 'lucide-react';
import { FEATURED_BURGER, type MenuItem } from '../data/menuData';

interface OrderModalProps {
  isOpen: boolean;
  item?: MenuItem | null;
  onClose: () => void;
}

interface AddOnItem {
  id: string;
  name: string;
  price: number;
}

const ADD_ONS: AddOnItem[] = [
  { id: 'fries', name: 'Crispy Loaded Fries', price: 129 },
  { id: 'dip', name: 'Liquid Cheddar Dip', price: 59 },
  { id: 'cola', name: 'Ice-Cold Cola (500ml)', price: 79 },
];

export function OrderModal({ isOpen, item, onClose }: OrderModalProps) {
  const activeItem = item ?? FEATURED_BURGER;
  const [quantity, setQuantity] = useState(1);
  const [heatLevel, setHeatLevel] = useState<'classic' | 'nashville'>('classic');
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>([]);
  const [customerName, setCustomerName] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Reset form state neatly whenever switching item or reopening
  useEffect(() => {
    if (isOpen) {
      setQuantity(1);
      setIsSubmitted(false);
    }
  }, [isOpen, activeItem.id]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const toggleAddOn = (id: string) => {
    setSelectedAddOns((prev) =>
      prev.includes(id) ? prev.filter((addonId) => addonId !== id) : [...prev, id],
    );
  };

  const addOnsTotal = ADD_ONS.filter((a) => selectedAddOns.includes(a.id)).reduce(
    (sum, addon) => sum + addon.price,
    0,
  );
  const hasFixedPrice = typeof activeItem.price === 'number';
  const baseTotal = hasFixedPrice ? (activeItem.price as number) * quantity : 0;
  const grandTotal = baseTotal + addOnsTotal;

  const displayTotalLabel = hasFixedPrice
    ? `₹${grandTotal}`
    : addOnsTotal > 0
      ? `Burger TBA + ₹${addOnsTotal}`
      : 'Price TBA';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  const handleResetAndClose = () => {
    setIsSubmitted(false);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A1024]/75 p-4 backdrop-blur-md"
      onClick={handleResetAndClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-3xl border-[3px] border-[#0A1024] bg-[#003689] text-white comic-shadow-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="halftone-dots pointer-events-none absolute inset-0 opacity-60" />

        {/* Header */}
        <div className="relative flex items-center justify-between border-b-[3px] border-[#0A1024] bg-[#FFD400] px-5 py-4 text-[#0A1024]">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0A1024] text-[#FFD400]">
              <Crown className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <h3 id="order-modal-title" className="font-display text-2xl leading-none uppercase">
                CLAIM YOUR KING
              </h3>
              <p className="font-condensed truncate text-xs font-extrabold tracking-widest uppercase">
                {activeItem.name} · {activeItem.priceLabel}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleResetAndClose}
            aria-label="Close order modal"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border-2 border-[#0A1024] bg-white text-[#0A1024] transition-transform hover:scale-105"
          >
            <X className="h-5 w-5 stroke-[2.75]" />
          </button>
        </div>

        {isSubmitted ? (
          <div className="relative p-6 text-center sm:p-8">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border-[3px] border-[#0A1024] bg-[#8CE94C] text-[#0A1024] comic-shadow">
              <CheckCircle2 className="h-9 w-9 stroke-[2.5]" />
            </div>

            <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#0A1024] bg-[#FF6B00] px-3 py-1 font-condensed text-xs font-black tracking-widest text-white uppercase">
              <Sparkles className="h-3.5 w-3.5" /> ORDER #CRWN-499 CONFIRMED
            </span>

            <h4 className="font-display mt-3 text-4xl tracking-wide text-[#FFD400] uppercase comic-text-shadow">
              CRUNCH IS ON THE WAY!
            </h4>

            <p className="mt-2 text-sm text-white/90 sm:text-base">
              {quantity}× {activeItem.name} (
              {heatLevel === 'classic' ? 'Original Crunch' : 'Fiery Nashville'})
              {selectedAddOns.length > 0 ? ` + ${selectedAddOns.length} side(s)` : ''}
              {customerName ? ` for ${customerName}` : ''}.
            </p>

            <div className="mt-5 rounded-2xl border-2 border-[#0A1024] bg-[#002361] p-4 comic-shadow-sm">
              <div className="flex items-center justify-between text-sm">
                <span className="font-semibold text-white/80">Estimated Delivery</span>
                <span className="font-condensed text-base font-black text-[#FFD400] uppercase">
                  18–22 MINS · PIPING HOT
                </span>
              </div>
              <div className="mt-2 flex items-center justify-between border-t border-white/15 pt-2">
                <span className="font-semibold text-white/80">Order Total</span>
                <span className="font-display text-2xl text-[#FFD400]">{displayTotalLabel}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleResetAndClose}
              className="mt-6 w-full rounded-xl border-[3px] border-[#0A1024] bg-[#FFD400] py-3 font-display text-xl tracking-wider text-[#0A1024] uppercase comic-shadow transition-transform hover:-translate-y-0.5"
            >
              CONTINUE EXPLORING
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="relative space-y-5 p-5 sm:p-6">
            {/* Selected Item Summary */}
            <div className="flex items-center justify-between gap-3 rounded-2xl border-2 border-[#0A1024] bg-[#002361]/90 p-3.5 comic-shadow-sm">
              <div className="flex min-w-0 items-center gap-3">
                <img
                  src={activeItem.image}
                  alt={activeItem.name}
                  className="h-14 w-20 shrink-0 rounded-xl border-2 border-[#0A1024] object-cover"
                />
                <div className="min-w-0">
                  <p className="font-condensed truncate text-base font-black tracking-wide text-white uppercase">
                    {activeItem.name}
                  </p>
                  <p className="font-display text-lg text-[#FFD400]">{activeItem.priceLabel}</p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-2 rounded-xl border-2 border-[#0A1024] bg-[#003689] px-2 py-1">
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#002361] text-white hover:bg-[#FF6B00]"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="font-display w-6 text-center text-lg">{quantity}</span>
                <button
                  type="button"
                  aria-label="Increase quantity"
                  onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                  className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#FFD400] text-[#0A1024] hover:bg-[#ffe34d]"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Crunch Style */}
            <div>
              <span className="font-condensed mb-2 block text-xs font-black tracking-[0.16em] text-[#FFD400] uppercase">
                CHOOSE YOUR CRUST HEAT
              </span>
              <div className="grid grid-cols-2 gap-2.5">
                {[
                  { id: 'classic' as const, label: 'ORIGINAL GOLDEN', sub: 'Signature herb crust' },
                  { id: 'nashville' as const, label: 'FIERY NASHVILLE', sub: 'Smoked chili glaze' },
                ].map((opt) => {
                  const selected = heatLevel === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setHeatLevel(opt.id)}
                      className={`rounded-xl border-2 border-[#0A1024] p-2.5 text-left transition-all ${
                        selected
                          ? 'bg-[#FF6B00] text-white comic-shadow-sm'
                          : 'bg-[#002361]/80 text-white/80 hover:bg-[#002361]'
                      }`}
                    >
                      <div className="flex items-center gap-1.5 font-condensed text-sm font-black uppercase">
                        <Flame className="h-3.5 w-3.5" />
                        <span>{opt.label}</span>
                      </div>
                      <p className="mt-0.5 text-[11px] opacity-90">{opt.sub}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Add-ons */}
            <div>
              <span className="font-condensed mb-2 block text-xs font-black tracking-[0.16em] text-[#FFD400] uppercase">
                UPGRADE YOUR COMBO
              </span>
              <div className="space-y-2">
                {ADD_ONS.map((addon) => {
                  const checked = selectedAddOns.includes(addon.id);
                  return (
                    <button
                      key={addon.id}
                      type="button"
                      onClick={() => toggleAddOn(addon.id)}
                      className={`flex w-full items-center justify-between rounded-xl border-2 border-[#0A1024] px-3.5 py-2 text-sm transition-colors ${
                        checked
                          ? 'bg-[#FFD400] font-bold text-[#0A1024]'
                          : 'bg-[#002361]/80 text-white hover:bg-[#002361]'
                      }`}
                    >
                      <span>{addon.name}</span>
                      <span className="font-condensed text-sm font-black">+₹{addon.price}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quick Delivery Inputs */}
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <input
                type="text"
                placeholder="Your Name"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                required
                className="rounded-xl border-2 border-[#0A1024] bg-[#002361] px-3.5 py-2.5 text-sm text-white placeholder:text-white/50 focus:border-[#FFD400] focus:outline-none"
              />
              <input
                type="text"
                placeholder="Delivery Street / Landmark"
                value={deliveryAddress}
                onChange={(e) => setDeliveryAddress(e.target.value)}
                required
                className="rounded-xl border-2 border-[#0A1024] bg-[#002361] px-3.5 py-2.5 text-sm text-white placeholder:text-white/50 focus:border-[#FFD400] focus:outline-none"
              />
            </div>

            {/* Confirm CTA */}
            <button
              type="submit"
              className="flex w-full items-center justify-between rounded-xl border-[3px] border-[#0A1024] bg-[#FFD400] px-5 py-3.5 text-[#0A1024] comic-shadow transition-transform hover:-translate-y-0.5 active:translate-y-0"
            >
              <span className="font-display text-2xl tracking-wider uppercase">
                PLACE ORDER NOW →
              </span>
              <span className="rounded-lg bg-[#0A1024] px-3 py-1 font-display text-xl text-[#FFD400]">
                {displayTotalLabel}
              </span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
