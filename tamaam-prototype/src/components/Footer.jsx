import React from 'react';
import { Mail, Phone, Clock, Camera } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-[var(--color-border-hairline)] py-16 px-6 bg-[var(--color-surface)] relative overflow-hidden">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 relative z-10">
        <div className="col-span-1 md:col-span-2">
          <a href="/" className="text-2xl font-serif font-light tracking-[0.3em] text-[var(--color-accent)]">
            TAMAAM.PK
          </a>
          <p className="mt-6 text-[var(--color-text-secondary)] font-sans text-sm leading-relaxed max-w-sm">
            At Tamaam.pk, our mission is simple — to ensure everyone in Pakistan gets the opportunity to read, learn, and grow. From Urdu novels and English bestsellers to academic books, we bring you a wide range of titles at affordable prices.
          </p>
        </div>
        
        <div>
          <h4 className="font-sans text-xs uppercase tracking-[0.2em] text-[var(--color-text-primary)] mb-6">Quick Links</h4>
          <ul className="space-y-3 font-sans text-sm text-[var(--color-text-secondary)]">
            <li><a href="/" className="hover:text-[var(--color-accent)] transition-colors duration-300">Home</a></li>
            <li><a href="#catalog-start" className="hover:text-[var(--color-accent)] transition-colors duration-300">Shop</a></li>
            <li><a href="#categories" className="hover:text-[var(--color-accent)] transition-colors duration-300">Categories</a></li>
            <li><a href="#about" className="hover:text-[var(--color-accent)] transition-colors duration-300">About Us</a></li>
            <li><a href="#contact" className="hover:text-[var(--color-accent)] transition-colors duration-300">Contact</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-sans text-xs uppercase tracking-[0.2em] text-[var(--color-text-primary)] mb-6">Get In Touch</h4>
          <ul className="space-y-4 font-sans text-sm text-[var(--color-text-secondary)]">
            <li className="flex items-center gap-3">
              <Mail size={16} className="text-[var(--color-accent)]" />
              <a href="mailto:tamaam.pk69@gmail.com" className="hover:text-[var(--color-accent)] transition-colors duration-300">tamaam.pk69@gmail.com</a>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={16} className="text-[var(--color-accent)]" />
              <a href="tel:+923277833098" className="hover:text-[var(--color-accent)] transition-colors duration-300">+92 327 7833098</a>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={16} className="text-[var(--color-accent)]" />
              <a href="tel:0517231233" className="hover:text-[var(--color-accent)] transition-colors duration-300">051 7231233</a>
            </li>
            <li className="flex items-center gap-3">
              <Clock size={16} className="text-[var(--color-accent)]" />
              <span>Call Timings: 10 AM - 9 PM</span>
            </li>
            <li className="flex items-center gap-3 pt-2">
              <a href="https://www.instagram.com/tamaam.pk_official/" target="_blank" rel="noopener noreferrer" className="text-[var(--color-accent)] hover:text-[var(--color-text-primary)] transition-colors duration-300">
                <Camera size={16} />
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-6xl mx-auto mt-16 pt-8 border-t border-[var(--color-border-hairline)] flex flex-col md:flex-row justify-between items-center relative z-10">
        <p className="font-sans text-xs text-[var(--color-text-secondary)]">© All Rights Reserved by Tamaam.pk 2026</p>
        <div className="font-sans text-xs uppercase tracking-[0.2em] text-[var(--color-accent)] mt-4 md:mt-0">
          A Premium Reading Experience
        </div>
      </div>
    </footer>
  );
}
