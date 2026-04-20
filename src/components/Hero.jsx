import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { ChevronDown, Play, Zap } from 'lucide-react';

const PARTICLES = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  size: Math.random() * 6 + 3,
  x: Math.random() * 100,
  y: Math.random() * 100,
  duration: Math.random() * 4 + 3,
  delay: Math.random() * 3,
  color: ['#FFD700', '#DC143C', '#7B2FBE', '#2BA8C8'][Math.floor(Math.random() * 4)],
}));

const SLANGS = [
  { text: '"Pichanai oda kadavul 🔥"', color: '#DC143C' },
  { text: '"Kadinama iru 💪"', color: '#FFD700' },
  { text: '"Consistency 💯"', color: '#7B2FBE' },
];

export default function Hero() {
  const scrollToAbout = () => {
    document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{ background: 'radial-gradient(ellipse at 30% 20%, #2D1B69 0%, #1a0a00 35%, #0A0A0F 70%)' }}
    >
      {/* Animated background grid */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: 'linear-gradient(rgba(255,215,0,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,215,0,0.3) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      {/* Haki aura radial glow */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(123,47,190,0.25) 0%, rgba(220,20,60,0.1) 40%, transparent 70%)' }}
        animate={{ scale: [1, 1.15, 1], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(255,215,0,0.08) 0%, transparent 60%)' }}
        animate={{ scale: [1.1, 1, 1.1], opacity: [0.4, 0.8, 0.4] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Floating particles */}
      {PARTICLES.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full pointer-events-none"
          style={{
            width: p.size,
            height: p.size,
            left: `${p.x}%`,
            top: `${p.y}%`,
            background: p.color,
            boxShadow: `0 0 ${p.size * 3}px ${p.color}`,
          }}
          animate={{
            y: [0, -40, 0],
            opacity: [0.3, 1, 0.3],
            scale: [1, 1.3, 1],
          }}
          transition={{ duration: p.duration, repeat: Infinity, delay: p.delay, ease: 'easeInOut' }}
        />
      ))}

      {/* ONE PIECE style sun/devil fruit glow top-right */}
      <motion.div
        className="absolute top-20 right-10 md:right-32 w-40 h-40 rounded-full opacity-20"
        style={{ background: 'radial-gradient(circle, #FFD700 0%, #FF6B35 40%, transparent 70%)' }}
        animate={{ scale: [1, 1.2, 1], rotate: [0, 360] }}
        transition={{ scale: { duration: 4, repeat: Infinity }, rotate: { duration: 30, repeat: Infinity, ease: 'linear' } }}
      />

      {/* Main content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 w-full pt-32 pb-24 flex-grow flex items-center">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-8 w-full">
          
          {/* Left Column - Content */}
          <div className="flex-1 text-center lg:text-left flex flex-col items-center lg:items-start max-w-2xl mx-auto lg:mx-0 lg:-translate-y-[5%]">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 glass-gold px-3 py-1.5 rounded-full mb-6"
            >
              <Zap size={14} className="text-gold" />
              <span className="font-accent text-[10px] sm:text-xs text-gold tracking-widest uppercase">Tamil Calisthenics Coach</span>
              <Zap size={14} className="text-gold" />
            </motion.div>

            {/* Main title */}
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8, ease: 'easeOut' }}
              className="font-display leading-none mb-4 tracking-tight"
              style={{ fontSize: 'clamp(4rem, 9vw, 8.5rem)' }}
            >
              <span className="text-gradient-gold block">KADINAMA</span>
              <span
                className="block text-white drop-shadow-2xl"
                style={{ WebkitTextStroke: '2px rgba(255,215,0,0.3)' }}
              >
                IRU 💪
              </span>
            </motion.h1>

            {/* Animated subtitle */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="font-accent text-lg md:text-xl text-white/75 mb-8 max-w-xl leading-relaxed lg:mr-auto h-[60px] sm:h-auto px-4 lg:px-0"
            >
              <TypeAnimation
                sequence={[
                  'Transform your body. Master your mindset. Live disciplined.',
                  3000,
                  'Every rep counts. Every day matters. Keep going.',
                  3000,
                  'Your journey starts now. Consistency dhan mass! 💯',
                  3000,
                ]}
                wrapper="span"
                cursor={true}
                repeat={Infinity}
                style={{ display: 'inline-block' }}
              />
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
              className="flex flex-row flex-wrap items-center justify-center lg:justify-start gap-4 mb-10 w-full px-4 lg:px-0"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn-primary flex items-center justify-center gap-2 glow-gold text-[13px] font-semibold py-2.5 px-6"
              >
                <Zap size={14} />
                Start Training
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => document.querySelector('#content')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn-secondary flex items-center justify-center gap-2 text-[13px] font-medium py-2.5 px-6"
              >
                <Play size={14} />
                Watch Journey
              </motion.button>
            </motion.div>

            {/* Tamil Slang Highlights */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.1 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-2 mb-10"
            >
              {SLANGS.map((s, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.2 + i * 0.15 }}
                  whileHover={{ scale: 1.08 }}
                  className="glass px-3 py-1.5 rounded-lg font-accent text-xs font-semibold tracking-wide"
                  style={{ color: s.color, textShadow: `0 0 20px ${s.color}80, 0 0 40px ${s.color}40` }}
                >
                  <motion.span
                    animate={{
                      textShadow: [
                        `0 0 10px ${s.color}80`,
                        `0 0 30px ${s.color}, 0 0 60px ${s.color}60`,
                        `0 0 10px ${s.color}80`,
                      ],
                    }}
                    transition={{ duration: 2, repeat: Infinity, delay: i * 0.5 }}
                  >
                    {s.text}
                  </motion.span>
                </motion.div>
              ))}
            </motion.div>

          </div>

          {/* Right Column - Standalone Transparent PNG (Pushed higher) */}
          <motion.div 
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="flex-1 w-full max-w-xl lg:max-w-2xl xl:max-w-3xl relative hidden md:block lg:ml-10 xl:ml-20 lg:-mt-24 lg:-translate-y-[45%]"
          >
            {/* Raw PNG with Constant B&W and Float Animation */}
            <motion.div 
              className="relative z-10 mx-auto w-full flex justify-center scale-110 lg:scale-[1.3] xl:scale-[1.4] origin-center mt-10 lg:mt-0" 
              style={{ filter: 'drop-shadow(0 -5px 20px rgba(255,215,0,0.1)) drop-shadow(0 20px 25px rgba(0,0,0,0.5))' }}
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            >
              <img 
                src="/kisthenics.png" 
                alt="Kishore Calisthenics" 
                className="w-full h-auto object-contain max-h-[90vh] lg:max-h-[100vh] grayscale-[0.4] sepia-[0.2] contrast-[1.15] brightness-[0.85] z-10 relative pointer-events-none transition-all duration-1000"
                style={{
                  maskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 60%, rgba(0,0,0,0) 95%)',
                  WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 60%, rgba(0,0,0,0) 95%)'
                }}
              />
            </motion.div>

            {/* Aura completely behind the transparent PNG */}
            <motion.div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[120%] rounded-full opacity-30 pointer-events-none z-0"
              style={{ background: 'radial-gradient(circle, #FFD700 0%, #DC143C 40%, transparent 70%)', filter: 'blur(80px)' }}
              animate={{ scale: [1, 1.1, 1], rotate: [0, 5, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
            />
          </motion.div>

        </div>
      </div>

      {/* Wave SVG at bottom */}
      <div className="absolute bottom-0 left-0 right-0 overflow-hidden h-32 pointer-events-none">
        <div className="wave-container" style={{ bottom: 0, height: '130px' }}>
          <svg
            className="wave-animate"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 1440 130"
            style={{ width: '200%', height: '100%' }}
            preserveAspectRatio="none"
          >
            <path
              fill="rgba(255,215,0,0.08)"
              d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,64C960,75,1056,85,1152,80C1248,75,1344,53,1392,42.7L1440,32L1440,130L0,130Z"
            />
          </svg>
          <svg
            className="wave-animate-slow"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 1440 130"
            style={{ width: '200%', height: '100%', position: 'absolute', top: 0, left: 0 }}
            preserveAspectRatio="none"
          >
            <path
              fill="rgba(220,20,60,0.06)"
              d="M0,32L48,37.3C96,43,192,53,288,64C384,75,480,85,576,80C672,75,768,53,864,48C960,43,1056,53,1152,64C1248,75,1344,85,1392,90.7L1440,96L1440,130L0,130Z"
            />
          </svg>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        onClick={scrollToAbout}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-white/40 hover:text-gold transition-colors"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <span className="font-accent text-xs tracking-widest uppercase">Scroll</span>
        <ChevronDown size={20} />
      </motion.button>
    </section>
  );
}
