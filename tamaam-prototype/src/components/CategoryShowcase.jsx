import React from 'react';
import { Book, Award, Sparkles, Shield, Bookmark, Heart } from 'lucide-react';

const CATEGORIES = [
  { name: 'Book Deals', count: '15 Sets', desc: 'Curated box sets & collection bundles', icon: Sparkles },
  { name: 'Psychology', count: '12 Volumes', desc: 'Personal growth & strategic thinking', icon: Award },
  { name: 'Fiction', count: '8 Novels', desc: 'Bestselling novels & fantasy epics', icon: Heart },
  { name: 'Philosophy & Society', count: '10 Classics', desc: 'Timeless masterpieces and prose', icon: Book },
  { name: 'Islamic', count: '6 Guides', desc: 'Islamic history & literature prep', icon: Shield },
  { name: 'Business & Wealth', count: '9 Volumes', desc: 'Economics, finance & mindset', icon: Bookmark },
];

export function CategoryShowcase({ onCategorySelect }) {
  return (
    <section className="py-20 px-6 border-b border-[var(--color-border-hairline)] bg-[#0A0A0C] relative">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <span className="text-[10px] font-sans font-bold tracking-[0.4em] uppercase text-[var(--color-accent)] mb-3">
            Browse Shelf
          </span>
          <h2 className="text-3xl md:text-4xl font-serif font-light text-[var(--color-text-primary)]">
            Explore Categories
          </h2>
          <div className="w-12 h-[1px] bg-[var(--color-accent)]/20 mt-4"></div>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {CATEGORIES.map((cat, idx) => {
            const Icon = cat.icon;
            return (
              <div
                key={cat.name}
                onClick={() => onCategorySelect(cat.name)}
                className="bg-[#141418] hover:bg-[#1C1C22] border border-[var(--color-border-hairline)] hover:border-[var(--color-accent)]/30 p-6 rounded-sm cursor-pointer flex flex-col items-center text-center justify-between group transition-all duration-300 relative"
              >
                {/* Accent corner border */}
                <div className="absolute top-0 right-0 w-2 h-2 border-r border-t border-[var(--color-accent)]/0 group-hover:border-[var(--color-accent)]/40 transition-all duration-300"></div>
                
                <div className="mb-4 text-[var(--color-accent)]/70 group-hover:text-[var(--color-accent)] transition-colors duration-300">
                  <Icon size={24} strokeWidth={1.5} />
                </div>

                <div>
                  <h3 className="font-serif text-sm text-[var(--color-text-primary)] group-hover:text-[var(--color-accent)] transition-colors duration-300">
                    {cat.name === 'Book Deals' ? 'Deals' : cat.name}
                  </h3>
                  <p className="text-[9px] font-sans uppercase tracking-widest text-text/40 mt-1">
                    {cat.count}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
