import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Zap, Star, Flame } from 'lucide-react';

const PROGRAMS = [
  {
    level: 'Beginner',
    subtitle: 'The Rookie Arc',
    icon: '🌱',
    color: '#2BA8C8',
    powerLevel: 30,
    duration: '8 Weeks',
    price: '₹999/mo',
    skills: ['Push-ups', 'Dips', 'Rows', 'Squat basics', 'Core control'],
    desc: 'Start your journey. Build the foundation. Every legend had a day one.',
    badge: 'Most Popular',
    badgeIcon: Star,
  },
  {
    level: 'Intermediate',
    subtitle: 'The Power Arc',
    icon: '⚡',
    color: '#FFD700',
    powerLevel: 65,
    duration: '10 Weeks',
    price: '₹1,499/mo',
    skills: ['Pull-ups', 'Dips L-sits', 'Pseudo planche', 'Pistol squats', 'Ring work'],
    desc: 'Level up your strength. Break your limits. This arc changes everything.',
    badge: 'Best Value',
    badgeIcon: Zap,
  },
  {
    level: 'Advanced',
    subtitle: 'The Conqueror Arc',
    icon: '🔥',
    color: '#DC143C',
    powerLevel: 99,
    duration: '12 Weeks',
    price: '₹2,299/mo',
    skills: ['Muscle-up', 'Handstand', 'Planche progression', 'Front lever', 'Human flag'],
    desc: 'Haki level: Conqueror. This is where legends are forged. No retreat.',
    badge: 'Elite',
    badgeIcon: Flame,
  },
];

function PowerBar({ level, color, inView }) {
  return (
    <div className="space-y-1 mb-6">
      <div className="flex justify-between items-center">
        <span className="font-accent text-xs text-white/50 uppercase tracking-widest">Power Level</span>
        <motion.span
          className="font-display text-lg"
          style={{ color }}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
        >
          {level}%
        </motion.span>
      </div>
      <div className="h-2 bg-white/10 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : {}}
          transition={{ duration: 1.2, delay: 0.5, ease: 'easeOut' }}
          className="h-full rounded-full relative overflow-hidden"
          style={{ background: `linear-gradient(90deg, ${color}60, ${color})` }}
        >
          <div
            className="absolute inset-0"
            style={{
              background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)',
              animation: 'shimmerBar 2s linear infinite',
            }}
          />
        </motion.div>
      </div>
    </div>
  );
}

export default function Programs() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="programs" className="relative py-24 md:py-36 overflow-hidden" ref={ref}>
      <div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(180deg, #0A0A0F 0%, #0f0a1e 50%, #0A0A0F 100%)' }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 glass-gold px-3 py-1.5 rounded-full mb-4">
            <span className="text-gold text-xs font-accent tracking-widest uppercase">Choose Your Arc</span>
          </div>
          <h2 className="section-title text-5xl md:text-7xl text-gradient-gold mb-4">PROGRAMS</h2>
          <p className="font-body text-white/50 max-w-xl mx-auto">
            Every hero starts somewhere. Choose your arc and begin the transformation.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
          {PROGRAMS.map((p, i) => {
            const BadgeIcon = p.badgeIcon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 60 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.15, duration: 0.6 }}
                whileHover={{ y: -12, scale: 1.02 }}
                className="relative rounded-2xl p-6 md:p-8 cursor-pointer group"
                style={{
                  background: `linear-gradient(135deg, ${p.color}08 0%, rgba(10,10,15,0.9) 100%)`,
                  border: `1px solid ${p.color}30`,
                }}
              >
                {/* Glow on hover */}
                <motion.div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ boxShadow: `0 0 40px ${p.color}20, inset 0 0 40px ${p.color}05` }}
                />

                {/* Badge */}
                <div
                  className="absolute -top-3 left-1/2 -translate-x-1/2 flex items-center gap-1 px-3 py-1 rounded-full text-xs font-accent font-bold uppercase tracking-wider"
                  style={{ background: p.color, color: '#0A0A0F' }}
                >
                  <BadgeIcon size={12} />
                  {p.badge}
                </div>

                {/* Icon + Level */}
                <div className="flex items-center gap-3 mb-4 mt-2">
                  <motion.span
                    className="text-4xl"
                    animate={{ rotate: [0, 10, -10, 0] }}
                    transition={{ duration: 3, repeat: Infinity, delay: i * 0.5 }}
                  >
                    {p.icon}
                  </motion.span>
                  <div>
                    <div className="font-display text-3xl" style={{ color: p.color }}>{p.level}</div>
                    <div className="font-accent text-xs text-white/40 uppercase tracking-widest">{p.subtitle}</div>
                  </div>
                </div>

                {/* Power bar */}
                <PowerBar level={p.powerLevel} color={p.color} inView={inView} />

                {/* Desc */}
                <p className="font-body text-white/60 text-sm mb-5 leading-relaxed">{p.desc}</p>

                {/* Skills */}
                <div className="space-y-2 mb-6">
                  {p.skills.map((skill, j) => (
                    <motion.div
                      key={j}
                      initial={{ opacity: 0, x: -10 }}
                      animate={inView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: 0.5 + i * 0.1 + j * 0.05 }}
                      className="flex items-center gap-2 font-accent text-sm text-white/70"
                    >
                      <div className="w-1.5 h-1.5 rounded-full" style={{ background: p.color }} />
                      {skill}
                    </motion.div>
                  ))}
                </div>

                {/* Duration + Price */}
                <div className="border-t pt-4" style={{ borderColor: `${p.color}20` }}>
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <div className="font-accent text-xs text-white/40 uppercase">Duration</div>
                      <div className="font-accent font-bold text-white">{p.duration}</div>
                    </div>
                    <div className="text-right">
                      <div className="font-accent text-xs text-white/40 uppercase">Investment</div>
                      <div className="font-display text-2xl" style={{ color: p.color }}>{p.price}</div>
                    </div>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                    className="w-full py-3 rounded-xl font-accent font-bold text-sm uppercase tracking-widest transition-all duration-300"
                    style={{
                      background: `${p.color}15`,
                      border: `1px solid ${p.color}40`,
                      color: p.color,
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = p.color;
                      e.currentTarget.style.color = '#0A0A0F';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = `${p.color}15`;
                      e.currentTarget.style.color = p.color;
                    }}
                  >
                    Start This Arc →
                  </motion.button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
