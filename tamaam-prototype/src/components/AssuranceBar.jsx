import React from 'react';
import { ShieldCheck, Truck, Sparkles, HeartHandshake } from 'lucide-react';

const PERKS = [
  {
    icon: Truck,
    title: "Cash On Delivery",
    desc: "Pay when you receive. Nationwide safe delivery via TCS/Leopards."
  },
  {
    icon: Sparkles,
    title: "Premium Print Quality",
    desc: "High-grade cream book paper, crisp printing, and robust bindings."
  },
  {
    icon: ShieldCheck,
    title: "WhatsApp Ordering",
    desc: "Order directly by chatting with Ali Bhai. Fast & personalized support."
  },
  {
    icon: HeartHandshake,
    title: "Satisfied Readers",
    desc: "Easy replacement policies if your copy has print defects."
  }
];

export function AssuranceBar() {
  return (
    <section className="bg-[#0D0D11] border-y border-[var(--color-border-hairline)] py-12 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        {PERKS.map((perk, idx) => {
          const Icon = perk.icon;
          return (
            <div key={idx} className="flex gap-4 items-start">
              <div className="bg-[#141418] border border-[var(--color-border-hairline)] p-3 rounded-sm text-[var(--color-accent)] shrink-0">
                <Icon size={18} strokeWidth={1.5} />
              </div>
              <div>
                <h4 className="font-serif text-sm text-[var(--color-text-primary)] font-medium mb-1.5">
                  {perk.title}
                </h4>
                <p className="font-sans text-[11px] text-text/50 leading-relaxed">
                  {perk.desc}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
