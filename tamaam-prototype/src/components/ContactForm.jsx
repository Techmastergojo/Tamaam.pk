import React, { useState } from 'react';
import { Mail, MapPin, Send, MessageCircle } from 'lucide-react';
import { MagnetButton } from './ReactBits/MagnetButton';

export function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.name && form.email && form.message) {
      setSubmitted(true);
      setTimeout(() => {
        setForm({ name: '', email: '', message: '' });
        setSubmitted(false);
      }, 3000);
    }
  };

  return (
    <section className="py-24 px-6 border-t border-[var(--color-border-hairline)] bg-[#0A0A0C] relative">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row gap-12 md:gap-16">
          
          {/* Left Column: Direct Contact Details */}
          <div className="w-full md:w-[45%] flex flex-col justify-between">
            <div>
              <span className="text-[10px] font-sans font-bold tracking-[0.4em] uppercase text-[var(--color-accent)] mb-3 block">
                Get In Touch
              </span>
              <h2 className="text-4xl md:text-5xl font-serif font-light text-[var(--color-text-primary)] mb-6">
                Connect With Us
              </h2>
              <p className="font-serif italic text-sm text-text/60 leading-relaxed mb-8">
                "Whether you're looking for a rare translation, bulk institution orders, or a specific edition recommendation, our library desk is here to assist you."
              </p>
            </div>

            <div className="space-y-6 text-xs font-sans text-text/70">
              <div className="flex items-center gap-4">
                <div className="bg-[#141418] border border-[var(--color-border-hairline)] p-3 rounded-sm text-[var(--color-accent)]">
                  <MapPin size={16} />
                </div>
                <div>
                  <h4 className="font-medium text-[var(--color-text-primary)]">Library Office</h4>
                  <p className="text-text/50 mt-1">G-11, Islamabad, Pakistan</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="bg-[#141418] border border-[var(--color-border-hairline)] p-3 rounded-sm text-[var(--color-accent)]">
                  <Mail size={16} />
                </div>
                <div>
                  <h4 className="font-medium text-[var(--color-text-primary)]">Support Email</h4>
                  <p className="text-text/50 mt-1">support@tamaam.pk</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <a
                  href="https://wa.me/923277833098"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 group"
                >
                  <div className="bg-[#141418] border border-[var(--color-border-hairline)] p-3 rounded-sm text-[#128C7E] group-hover:bg-[#128C7E]/10 transition-colors">
                    <MessageCircle size={16} />
                  </div>
                  <div>
                    <h4 className="font-medium text-[var(--color-text-primary)] group-hover:text-[var(--color-accent)] transition-colors">WhatsApp Order Desk</h4>
                    <p className="text-[#128C7E] mt-1">+92 327 7833098</p>
                  </div>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: High-end Form Card */}
          <div className="w-full md:w-[55%] bg-[#141418] border border-[var(--color-border-hairline)] p-8 rounded-sm relative">
            <h3 className="font-serif text-2xl text-[var(--color-text-primary)] mb-6 font-light">
              Send an Inquiry
            </h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="text-[9px] font-sans font-bold uppercase tracking-widest text-text/40 block mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="e.g. Zainab Malik"
                  className="w-full bg-[#0A0A0C] border border-[var(--color-border-hairline)] focus:border-[var(--color-accent)]/60 text-sm px-4 py-3 rounded-sm text-[var(--color-text-primary)] outline-none transition-colors"
                />
              </div>

              <div>
                <label className="text-[9px] font-sans font-bold uppercase tracking-widest text-text/40 block mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="e.g. zainab@gmail.com"
                  className="w-full bg-[#0A0A0C] border border-[var(--color-border-hairline)] focus:border-[var(--color-accent)]/60 text-sm px-4 py-3 rounded-sm text-[var(--color-text-primary)] outline-none transition-colors"
                />
              </div>

              <div>
                <label className="text-[9px] font-sans font-bold uppercase tracking-widest text-text/40 block mb-2">
                  Query or Book Request
                </label>
                <textarea
                  rows={4}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell us what books you are looking for..."
                  className="w-full bg-[#0A0A0C] border border-[var(--color-border-hairline)] focus:border-[var(--color-accent)]/60 text-sm px-4 py-3 rounded-sm text-[var(--color-text-primary)] outline-none transition-colors resize-none"
                />
              </div>

              <MagnetButton
                type="submit"
                className="w-full bg-[var(--color-accent)] hover:bg-[#cfa52f] text-[#0A0A0C] font-sans font-bold uppercase text-xs py-3.5 rounded-sm transition-colors duration-300 tracking-wider flex items-center justify-center gap-2"
              >
                <Send size={14} />
                {submitted ? "Inquiry Sent!" : "Submit Inquiry"}
              </MagnetButton>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}
