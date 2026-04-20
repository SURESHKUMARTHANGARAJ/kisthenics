import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Anchor, Compass, Sword, Flame } from 'lucide-react';

const TRAITS = [
  { icon: Anchor, label: 'Disciplined', desc: "Like a Pirate King's journey" },
  { icon: Compass, label: 'Consistent', desc: '365 days, no excuses' },
  { icon: Sword, label: 'Dedicated', desc: 'Every rep is a promise' },
  { icon: Flame, label: 'Passionate', desc: 'Fire never goes out' },
];

export default function About() {
  const [ref, inView] = useInView({ threshold: 0.2, triggerOnce: true });

  return (
    <section id="about" className="relative py-24 md:py-36 overflow-hidden" ref={ref}>
      {/* BG gradient */}
      <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, #0A0A0F 0%, #0d0818 50%, #0A0A0F 100%)' }} />

      {/* Decorative circle */}
      <motion.div
        className="absolute top-1/2 right-[-200px] w-[500px] h-[500px] rounded-full opacity-10 border border-gold/30"
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Left — Visual */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            {/* Main card */}
            <div className="relative glass-gold rounded-2xl p-1 glow-gold">
              <div
                className="rounded-xl overflow-hidden"
                style={{
                  background: 'linear-gradient(135deg, #1a0a2e, #0d1a35)',
                  minHeight: '480px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '20px',
                  padding: '40px',
                }}
              >
                {/* Real Image Container */}
                <motion.div
                  className="relative w-full max-w-[280px] mx-auto rounded-xl overflow-hidden group shadow-2xl"
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                >
                  {/* Dynamic Color Overlay Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-gold/20 via-transparent to-crimson/20 mix-blend-overlay z-10 pointer-events-none transition-opacity duration-500 group-hover:opacity-0" />
                  
                  <img
                    src="/kisthenics3.jpg"
                    alt="Kishore Training"
                    className="w-full h-[320px] object-cover grayscale-[0.2] contrast-[1.15] brightness-95 transition-transform duration-700 group-hover:scale-105"
                  />
                  
                  {/* Aesthetic Frame Lines */}
                  <div className="absolute inset-0 border border-gold/30 rounded-xl z-20 pointer-events-none transition-all duration-500 group-hover:border-gold/60" />
                  
                  {/* Bottom fade into the card background */}
                  <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#0d1a35] to-transparent z-10 pointer-events-none" />
                </motion.div>

                <div className="text-center mt-2 relative z-20">
                  <div className="font-display text-4xl text-gradient-gold mb-1">KISHORE</div>
                  <div className="font-accent text-gold/50 tracking-widest uppercase text-sm">Calisthenics Athlete</div>
                </div>

                {/* One Piece themed quote */}
                <motion.div
                  className="glass px-5 py-3 rounded-lg max-w-xs text-center relative z-20"
                  animate={{ opacity: [0.7, 1, 0.7] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  <p className="font-accent text-gold/80 text-sm italic">
                    "I will be the King of this journey. No shortcuts."
                  </p>
                  <p className="font-accent text-white/30 text-xs mt-1">— Kisthenics Kishore</p>
                </motion.div>
              </div>
            </div>

            {/* Floating badges */}
            <motion.div
              className="absolute -top-4 -right-4 glass-gold px-3 py-2 rounded-lg glow-gold"
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <div className="font-display text-2xl text-gold">3+</div>
              <div className="font-accent text-xs text-white/50 uppercase">Years</div>
            </motion.div>
            <motion.div
              className="absolute -bottom-4 -left-4 glass px-3 py-2 rounded-lg glow-red"
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              <div className="font-display text-2xl text-crimson">100K</div>
              <div className="font-accent text-xs text-white/50 uppercase">Subscribers</div>
            </motion.div>
          </motion.div>

          {/* Right — Story */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="inline-flex items-center gap-2 glass-gold px-3 py-1.5 rounded-full mb-4">
              <span className="text-gold text-xs font-accent tracking-widest uppercase">My Story</span>
            </div>
            <h2 className="section-title text-5xl md:text-6xl text-gradient-gold mb-6 leading-tight">
              THE JOURNEY
              <br />
              <span className="text-white">NEVER STOPS</span>
            </h2>

            <div className="space-y-5 font-body text-white/70 leading-relaxed text-base md:text-lg">
              <p>
                I am Kishore, a dedicated calisthenics coach from Tamil Nadu on a mission to redefine fitness. I've spent years mastering bodyweight mechanics to unlock elite human performance, proving that <span className="text-gold font-semibold">gravity is the only resistance you need</span> when backed by unbreakable discipline.
              </p>
              {/* <p>
                For me, training goes far beyond just aesthetics—it's a boundless pursuit of <span className="text-haki-light font-semibold">absolute freedom and functional mastery</span>. My approach merges explosive street-workout dynamics with a warrior's enduring mindset to build a physique capable of extraordinary feats.
              </p> */}
              <p>
                Today, I help hundreds of youngsters across Tamil Nadu — and online — build strength, confidence, and a warrior's mindset. No steroids. No shortcuts.
                <span className="slang-highlight ml-2">Kadinama iru 💪</span>
              </p>
            </div>

            {/* Trait cards */}
            <div className="grid grid-cols-2 gap-3 mt-8">
              {TRAITS.map((t, i) => {
                const Icon = t.icon;
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.4 + i * 0.1 }}
                    whileHover={{ scale: 1.04, y: -4 }}
                    className="glass p-4 rounded-xl cursor-default"
                  >
                    <Icon size={22} className="text-gold mb-2" />
                    <div className="font-accent font-bold text-white text-sm">{t.label}</div>
                    <div className="font-body text-xs text-white/40 mt-0.5">{t.desc}</div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
