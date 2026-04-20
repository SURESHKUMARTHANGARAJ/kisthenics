import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const QUOTES = [
  {
    text: 'Discipline is freedom.',
    sub: 'When you control your habits, you control your destiny.',
    accent: '#FFD700',
    size: 'text-5xl md:text-7xl',
    emoji: '⚔️',
  },
  {
    text: 'Small habits create big change.',
    sub: 'One rep at a time. One day at a time.',
    accent: '#DC143C',
    size: 'text-4xl md:text-6xl',
    emoji: '🌊',
  },
  {
    text: 'Strength is built daily.',
    sub: 'Not in the gym. In your mind. Every morning you wake up and choose.',
    accent: '#7B2FBE',
    size: 'text-4xl md:text-6xl',
    emoji: '🌟',
  },
];

const PILLARS = [
  { label: '🧠 Mind', desc: 'Train your mind first. Your body follows.' },
  { label: '💪 Body', desc: 'Functional strength with no equipment.' },
  { label: '🍛 Diet', desc: 'Eat real Indian food. Stay lean naturally.' },
  { label: '🔁 Habits', desc: 'Consistency over intensity. Always.' },
];

export default function Philosophy() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="philosophy" className="relative py-24 md:py-36 overflow-hidden" ref={ref}>
      {/* Animated bg */}
      <div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(135deg, #1a0030 0%, #0A0A0F 40%, #0d1a00 100%)' }}
      />
      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: 'linear-gradient(rgba(255,215,0,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,215,0,0.5) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
        }}
      />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 glass-gold px-3 py-1.5 rounded-full mb-4">
            <span className="text-gold text-xs font-accent tracking-widest uppercase">Philosophy</span>
          </div>
          <h2 className="section-title text-5xl md:text-7xl text-gradient-gold mb-4">THE CODE</h2>
          <p className="font-body text-white/50 max-w-xl mx-auto">
            These aren't just quotes. These are the principles that guide every rep, every meal, every morning.
          </p>
        </motion.div>

        {/* Quotes */}
        <div className="space-y-12 mb-20">
          {QUOTES.map((q, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: i % 2 === 0 ? -60 : 60 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: i * 0.2, duration: 0.7 }}
              className={`flex ${i % 2 === 0 ? 'justify-start' : 'justify-end'}`}
            >
              <div
                className="glass rounded-2xl p-8 max-w-2xl w-full relative overflow-hidden"
                style={{ border: `1px solid ${q.accent}20` }}
              >
                {/* Bg glow */}
                <div
                  className="absolute top-0 bottom-0 w-1 rounded-full"
                  style={{ left: i % 2 === 0 ? 0 : 'auto', right: i % 2 !== 0 ? 0 : 'auto', background: q.accent }}
                />
                <div
                  className="absolute inset-0 opacity-5"
                  style={{ background: `radial-gradient(circle at ${i % 2 === 0 ? '0%' : '100%'} 50%, ${q.accent}, transparent)` }}
                />

                <div className="relative">
                  <motion.span
                    className="text-5xl block mb-4"
                    animate={{ rotate: [0, 5, -5, 0] }}
                    transition={{ duration: 4, repeat: Infinity, delay: i }}
                  >
                    {q.emoji}
                  </motion.span>
                  <motion.h3
                    className={`font-display ${q.size} leading-tight mb-3`}
                    style={{ color: q.accent }}
                    animate={{
                      textShadow: [
                        `0 0 20px ${q.accent}40`,
                        `0 0 40px ${q.accent}80`,
                        `0 0 20px ${q.accent}40`,
                      ],
                    }}
                    transition={{ duration: 3, repeat: Infinity, delay: i }}
                  >
                    {q.text}
                  </motion.h3>
                  <p className="font-body text-white/50 text-sm md:text-base">{q.sub}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Pillars */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6 }}
        >
          <h3 className="section-title text-3xl md:text-4xl text-center text-white mb-8">
            THE <span className="text-gradient-gold">4 PILLARS</span>
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {PILLARS.map((p, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.7 + i * 0.1 }}
                whileHover={{ scale: 1.05, y: -4 }}
                className="glass glass-gold rounded-xl p-5 text-center cursor-default"
              >
                <div className="text-3xl mb-3">{p.label.split(' ')[0]}</div>
                <div className="font-accent font-bold text-gold text-sm mb-1">{p.label.split(' ').slice(1).join(' ')}</div>
                <div className="font-body text-white/40 text-xs leading-relaxed">{p.desc}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
