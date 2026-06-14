import React from 'react';
import { Phone, MessageSquare, Truck } from 'lucide-react';

const InstagramIcon = ({ size = 12, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

export function AnnouncementBar() {
  return (
    <div className="bg-[#060608] border-b border-[var(--color-border-hairline)] text-text/60 text-[9px] md:text-[10px] py-2.5 px-6 font-sans uppercase tracking-[0.2em] relative z-50 flex flex-col sm:flex-row justify-between items-center gap-2">
      {/* Left items: Trust callout */}
      <div className="flex items-center gap-2 text-[var(--color-accent)] font-semibold">
        <Truck size={12} />
        <span>Cash On Delivery Nationwide</span>
      </div>
      
      {/* Right items: Social & Contact */}
      <div className="flex items-center flex-wrap gap-4 sm:gap-6 justify-center">
        <a 
          href="tel:0517231233" 
          className="flex items-center gap-1.5 hover:text-[var(--color-accent)] transition-colors duration-300"
        >
          <Phone size={10} />
          <span>051 7231233</span>
        </a>
        
        <a 
          href="https://wa.me/923277833098" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="flex items-center gap-1.5 hover:text-[var(--color-accent)] transition-colors duration-300"
        >
          <MessageSquare size={10} />
          <span>+92 327 7833098</span>
        </a>
        
        <a 
          href="https://www.instagram.com/tamaam.pk_official/" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="flex items-center gap-1.5 hover:text-[var(--color-accent)] transition-colors duration-300 animate-pulse"
        >
          <InstagramIcon size={10} />
          <span>@tamaam.pk_official</span>
        </a>
      </div>
    </div>
  );
}
