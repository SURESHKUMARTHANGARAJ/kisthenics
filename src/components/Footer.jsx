import React from 'react';
import { motion } from 'framer-motion';

const InstagramIcon = ({ size = 24, color = 'currentColor', ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
  </svg>
);

const YoutubeIcon = ({ size = 24, color = 'currentColor', ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color} {...props}>
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
  </svg>
);

import { MessageCircle, Heart } from 'lucide-react';
const NAV = ['About', 'Services', 'Programs', 'Content', 'Transformation', 'Contact'];

export default function Footer() {
  const scrollTo = (id) => {
    document.querySelector(`#${id.toLowerCase()}`)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="relative overflow-hidden bg-dark pt-16 pb-8">
      {/* Top border */}
      <div className="absolute top-0 left-0 right-0 h-px divider-gold" />

      {/* Glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-32 opacity-10 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, #FFD700, transparent)' }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-12 border-b border-white/5">
          {/* Brand */}
          <div>
            <div className="font-display text-4xl text-gradient-gold tracking-widest mb-2">KISTHENICS</div>
            <div className="font-accent text-gold/40 tracking-widest uppercase text-xs mb-4">Kishore</div>
            <p className="font-body text-white/40 text-sm leading-relaxed mb-5 max-w-xs">
              Tamil calisthenics coach on a mission to make fitness simple, accessible, and transformative for every Indian.
            </p>
            <div className="flex gap-3">
              {[
                { Icon: InstagramIcon, href: 'https://www.instagram.com/kisthenics2024/', color: '#E1306C' },
                { Icon: YoutubeIcon, href: 'https://www.youtube.com/@kisthenics', color: '#FF0000' },
                { Icon: MessageCircle, href: 'https://wa.me/919999999999', color: '#25D366' },
              ].map(({ Icon, href, color }, i) => (
                <motion.a
                  key={i}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.15, y: -3 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 glass rounded-xl flex items-center justify-center"
                  style={{ border: `1px solid ${color}30` }}
                >
                  <Icon size={18} style={{ color }} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Nav */}
          <div>
            <div className="font-accent text-white/60 uppercase text-xs tracking-widest mb-5">Quick Links</div>
            <div className="space-y-3">
              {NAV.map((n) => (
                <button
                  key={n}
                  onClick={() => scrollTo(n)}
                  className="block font-accent text-white/40 hover:text-gold transition-colors text-sm tracking-wide"
                >
                  {n}
                </button>
              ))}
            </div>
          </div>

          {/* Philosophy */}
          <div>
            <div className="font-accent text-white/60 uppercase text-xs tracking-widest mb-5">The Code</div>
            <div className="space-y-3">
              {[
                '"Discipline is freedom"',
                '"Small habits create big change"',
                '"Strength is built daily"',
                '"Kadinama iru 💪"',
                '"Consistency dhan mass 💯"',
              ].map((q, i) => (
                <div key={i} className="font-accent text-white/30 text-sm italic hover:text-gold/60 transition-colors cursor-default">{q}</div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-white/20 text-xs font-body">
          <div>© {new Date().getFullYear()} Kisthenics Kishore. All rights reserved.</div>
          <div className="flex items-center gap-1">
            Made with <Heart size={12} className="text-crimson mx-1" fill="#DC143C" /> in Tamil Nadu
          </div>
          <div>Inspired by Kisthenics🏴‍☠️</div>
        </div>
      </div>
    </footer>
  );
}
