import React, { useState, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Quote, Star, ChevronLeft, ChevronRight } from 'lucide-react';

const TRANSFORMATIONS = [
  {
    name: 'Vignesh Kumar',
    age: 22,
    location: 'Chennai',
    before: { label: 'Before', weight: '82kg', desc: 'Skinny fat, no strength' },
    after: { label: 'After', weight: '72kg', desc: 'Lean, strong, first pull-up' },
    months: 4,
    quote: '"Kishore anna made me believe I can do it. From zero pull-ups to 10 reps in 4 months!"',
    color: '#FFD700',
    emoji: '🔥',
  },
  {
    name: 'Ramesh Babu',
    age: 28,
    location: 'Coimbatore',
    before: { label: 'Before', weight: '95kg', desc: 'Overweight, low energy' },
    after: { label: 'After', weight: '78kg', desc: 'Muscle-up achieved!' },
    months: 6,
    quote: '"Never thought an online coach could make this difference. Nandri Kishore anna!"',
    color: '#DC143C',
    emoji: '💪',
  },
  {
    name: 'Priya Lakshmi',
    age: 19,
    location: 'Madurai',
    before: { label: 'Before', weight: '58kg', desc: 'Weak, no confidence' },
    after: { label: 'After', weight: '54kg', desc: 'Toned, confident, strong mind' },
    months: 3,
    quote: '"The diet plan was so simple — just Indian food. No fancy supplements needed!"',
    color: '#7B2FBE',
    emoji: '⚡',
  },
];

function TransformCard({ t, isActive }) {
  const [sliderX, setSliderX] = useState(50);
  const containerRef = useRef(null);
  const isDragging = useRef(false);

  const updateSlider = useCallback((clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const pct = Math.max(5, Math.min(95, ((clientX - rect.left) / rect.width) * 100));
    setSliderX(pct);
  }, []);

  const onMouseDown = () => { isDragging.current = true; };
  const onMouseUp = () => { isDragging.current = false; };
  const onMouseMove = (e) => { if (isDragging.current) updateSlider(e.clientX); };
  const onTouchMove = (e) => { updateSlider(e.touches[0].clientX); };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: isActive ? 1 : 0.4, scale: isActive ? 1 : 0.9 }}
      transition={{ duration: 0.5 }}
      className="w-full"
    >
      {/* Before/After Slider */}
      <div
        ref={containerRef}
        className="before-after-container aspect-[4/3] md:aspect-[16/9] mb-6 select-none"
        onMouseDown={onMouseDown}
        onMouseUp={onMouseUp}
        onMouseLeave={onMouseUp}
        onMouseMove={onMouseMove}
        onTouchMove={onTouchMove}
        style={{ cursor: 'ew-resize' }}
      >
        {/* AFTER panel (full) */}
        <div
          className="absolute inset-0 flex flex-col items-center justify-center font-accent"
          style={{ background: `linear-gradient(135deg, ${t.color}15, #0f0a1e)` }}
        >
          <span className="text-8xl mb-3">{t.emoji}</span>
          <div className="font-display text-3xl" style={{ color: t.color }}>AFTER</div>
          <div className="text-white/60 text-sm">{t.after.weight}</div>
          <div className="text-white/40 text-xs mt-1">{t.after.desc}</div>
        </div>

        {/* BEFORE panel (clipped) */}
        <div
          className="absolute inset-0 flex flex-col items-center justify-center font-accent overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - sliderX}% 0 0)`, background: 'linear-gradient(135deg, #1a1a2e, #111118)' }}
        >
          <span className="text-8xl mb-3 grayscale opacity-60">😔</span>
          <div className="font-display text-3xl text-white/60">BEFORE</div>
          <div className="text-white/40 text-sm">{t.before.weight}</div>
          <div className="text-white/30 text-xs mt-1">{t.before.desc}</div>
        </div>

        {/* Slider line */}
        <div
          className="absolute top-0 bottom-0 w-1 z-10"
          style={{ left: `${sliderX}%`, background: t.color, transform: 'translateX(-50%)' }}
        >
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center text-dark font-bold text-xs"
            style={{ background: t.color, boxShadow: `0 0 20px ${t.color}80` }}
          >
            ↔
          </div>
        </div>

        {/* Labels */}
        <div className="absolute top-3 left-3 glass px-2 py-1 rounded text-xs font-accent text-white/70">Before</div>
        <div className="absolute top-3 right-3 glass px-2 py-1 rounded text-xs font-accent" style={{ color: t.color }}>After</div>
      </div>

      {/* Testimonial */}
      <div className="glass rounded-2xl p-6" style={{ border: `1px solid ${t.color}20` }}>
        <Quote size={20} style={{ color: t.color }} className="mb-3 opacity-60" />
        <p className="font-body text-white/80 text-sm md:text-base leading-relaxed italic mb-4">{t.quote}</p>
        <div className="flex items-center gap-3">
          <div
            className="w-12 h-12 rounded-full flex items-center justify-center font-display text-xl"
            style={{ background: `${t.color}20`, border: `2px solid ${t.color}40` }}
          >
            {t.name[0]}
          </div>
          <div>
            <div className="font-accent font-bold text-white text-sm">{t.name}</div>
            <div className="font-body text-xs text-white/40">{t.age} yrs · {t.location} · {t.months} months</div>
          </div>
          <div className="ml-auto flex">
            {Array.from({ length: 5 }, (_, j) => (
              <Star key={j} size={14} fill={t.color} style={{ color: t.color }} />
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Transformation() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c - 1 + TRANSFORMATIONS.length) % TRANSFORMATIONS.length);
  const next = () => setCurrent((c) => (c + 1) % TRANSFORMATIONS.length);

  return (
    <section id="transformation" className="relative py-24 md:py-36 overflow-hidden" ref={ref}>
      <div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(180deg, #0A0A0F 0%, #0a1018 50%, #0A0A0F 100%)' }}
      />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 glass-gold px-3 py-1.5 rounded-full mb-4">
            <span className="text-gold text-xs font-accent tracking-widest uppercase">Proof</span>
          </div>
          <h2 className="section-title text-5xl md:text-7xl text-gradient-gold mb-4">TRANSFORMATIONS</h2>
          <p className="font-body text-white/50 max-w-xl mx-auto">
            Real students. Real results. Drag the slider to see the change.
          </p>
        </motion.div>

        {/* Carousel */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.3 }}
        >
          <TransformCard t={TRANSFORMATIONS[current]} isActive={true} key={current} />

          {/* Controls */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={prev}
              className="w-12 h-12 glass rounded-full flex items-center justify-center text-white/70 hover:text-gold transition-colors"
            >
              <ChevronLeft size={20} />
            </motion.button>
            {TRANSFORMATIONS.map((_, i) => (
              <motion.button
                key={i}
                onClick={() => setCurrent(i)}
                className="h-2 rounded-full transition-all duration-300"
                animate={{ width: i === current ? 32 : 8, background: i === current ? '#FFD700' : 'rgba(255,255,255,0.2)' }}
              />
            ))}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={next}
              className="w-12 h-12 glass rounded-full flex items-center justify-center text-white/70 hover:text-gold transition-colors"
            >
              <ChevronRight size={20} />
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
