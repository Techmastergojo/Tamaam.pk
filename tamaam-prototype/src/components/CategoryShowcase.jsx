import React from 'react';
import { Book, Award, Sparkles, Shield, Bookmark, Heart, FileText, Brain, Briefcase, Smile, Users } from 'lucide-react';
import { SpotlightCard } from './ReactBits/SpotlightCard';

const CATEGORIES = [
  { name: 'Deals', icon: Sparkles },
  { name: 'Business', icon: Briefcase },
  { name: 'Children', icon: Smile },
  { name: 'Competitive Exam', icon: Award },
  { name: 'Fiction', icon: Heart },
  { name: 'Literature', icon: Bookmark },
  { name: 'Non-Fiction', icon: FileText },
  { name: 'Philosophy', icon: Brain },
  { name: 'Romance', icon: Users },
  { name: 'Self Help', icon: Shield },
];

export function CategoryShowcase({ onCategorySelect }) {
  return (
    <section id="categories" className="py-20 px-6 border-b border-[var(--color-border-hairline)] bg-[#0A0A0C] relative">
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
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {CATEGORIES.map((cat, idx) => {
            const Icon = cat.icon;
            return (
              <SpotlightCard
                key={cat.name}
                spotlightColor="rgba(212, 175, 55, 0.15)"
                className="bg-[#141418] hover:bg-[#1C1C22] border border-[var(--color-border-hairline)] p-6 rounded-sm cursor-pointer flex flex-col items-center text-center justify-between group transition-all duration-300"
              >
                <div 
                  onClick={() => onCategorySelect(cat.name)}
                  className="flex flex-col items-center w-full h-full"
                >
                  <div className="mb-4 text-[var(--color-accent)]/70 group-hover:text-[var(--color-accent)] transition-colors duration-300">
                    <Icon size={24} strokeWidth={1.5} />
                  </div>

                  <div>
                    <h3 className="font-serif text-sm text-[var(--color-text-primary)] group-hover:text-[var(--color-accent)] transition-colors duration-300">
                      {cat.name}
                    </h3>
                  </div>
                </div>
              </SpotlightCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
