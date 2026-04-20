import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Monitor, Dumbbell, TrendingUp, Leaf, Users, Zap } from 'lucide-react';

const SERVICES = [
  {
    icon: Monitor,
    title: 'Personal Training',
    sub: 'Online & Offline',
    desc: 'Custom training plans tailored to your body type, goals, and schedule. Train from anywhere or meet in person.',
    color: '#FFD700',
    gradient: 'from-yellow-900/30 to-transparent',
  },
  {
    icon: Dumbbell,
    title: 'Calisthenics Programs',
    sub: '8–12 Week Plans',
    desc: 'Structured beginner to advanced programs focused on bodyweight mastery — pull-ups, muscle-ups, handstands.',
    color: '#DC143C',
    gradient: 'from-red-900/30 to-transparent',
  },
  {
    icon: TrendingUp,
    title: 'Transformation Coaching',
    sub: 'Body Recomp',
    desc: 'Complete physique transformation using progressive overload, discipline habits, and weekly check-ins.',
    color: '#7B2FBE',
    gradient: 'from-purple-900/30 to-transparent',
  },
  {
    icon: Leaf,
    title: 'Diet Guidance',
    sub: 'Simple Indian Diet',
    desc: 'No fancy supplements. Real food — idli, dal, rice, eggs — structured for your fitness goals and budget.',
    color: '#2BA8C8',
    gradient: 'from-blue-900/30 to-transparent',
  },
  {
    icon: Users,
    title: '1:1 Mentorship',
    sub: 'Full Accountability',
    desc: 'WhatsApp support, weekly calls, form checks, and a coach who pushes you past your limits every day.',
    color: '#FF6B35',
    gradient: 'from-orange-900/30 to-transparent',
  },
  {
    icon: Zap,
    title: 'Strength Programs',
    sub: 'Raw Power & Dynamics',
    desc: 'Advanced strength protocols designed to shatter plateaus, unlock new skills, and build explosive functional power.',
    color: '#00E5FF',
    gradient: 'from-cyan-900/30 to-transparent',
  },
];

export default function Services() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="services" className="relative py-24 md:py-36 overflow-hidden" ref={ref}>
      <div className="absolute inset-0 bg-dark" />
      {/* BG accent */}
      <div className="absolute top-0 left-0 right-0 h-px divider-gold" />
      <div className="absolute bottom-0 left-0 right-0 h-px divider-gold" />
      <motion.div
        className="absolute right-0 top-1/2 -translate-y-1/2 w-80 h-80 rounded-full opacity-5"
        style={{ background: 'radial-gradient(circle, #FFD700, transparent)' }}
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
            <span className="text-gold text-xs font-accent tracking-widest uppercase">What I Offer</span>
          </div>
          <h2 className="section-title text-5xl md:text-7xl text-gradient-gold mb-4">SERVICES</h2>
          <p className="font-body text-white/50 max-w-xl mx-auto">
            Everything you need to become the strongest version of yourself — physically and mentally.
          </p>
        </motion.div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="glass cursor-pointer rounded-2xl p-6 sm:p-8 relative overflow-hidden group"
                style={{ border: `1px solid ${s.color}22` }}
              >
                {/* BG gradient on hover */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${s.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                />

                <div className="relative z-10">
                  {/* Icon */}
                  <motion.div
                    whileHover={{ rotate: 15, scale: 1.1 }}
                    className="w-14 h-14 rounded-xl flex items-center justify-center mb-5"
                    style={{ background: `${s.color}18`, border: `1px solid ${s.color}30` }}
                  >
                    <Icon size={28} style={{ color: s.color }} />
                  </motion.div>

                  <div className="font-accent text-xs tracking-widest uppercase mb-1" style={{ color: `${s.color}80` }}>
                    {s.sub}
                  </div>
                  <h3 className="font-display text-2xl md:text-3xl text-white mb-3">{s.title}</h3>
                  <p className="font-body text-white/55 text-sm leading-relaxed">{s.desc}</p>

                  {/* Hover CTA */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileHover={{ opacity: 1, y: 0 }}
                    className="mt-4 font-accent text-sm font-bold uppercase tracking-widest"
                    style={{ color: s.color }}
                  >
                    Learn More →
                  </motion.div>
                </div>

                {/* Corner glow */}
                <div
                  className="absolute bottom-0 right-0 w-24 h-24 rounded-tl-full opacity-0 group-hover:opacity-20 transition-opacity duration-500"
                  style={{ background: s.color }}
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
