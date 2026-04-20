import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Play, Eye } from 'lucide-react';

const VIDEOS = [
  {
    id: '0_1Ci8bfPtw',
    title: '100 Days Hard Challenge 💯',
    subtitle: 'Pushing limits for 100 straight days',
    duration: '8:24',
    views: '12K',
    thumb: '💯',
    color: '#FFD700',
    category: 'Challenge',
  },
  {
    id: 'PmwaNuRP0N4',
    title: 'Kulir Kaala Savaal ❄️',
    subtitle: 'Embracing the winter training grind',
    duration: '15:30',
    views: '45K',
    thumb: '❄️',
    color: '#DC143C',
    category: 'Challenge',
  },
  {
    id: 'fcV9HQxBWQw',
    title: 'Day in Village 🌴',
    subtitle: 'Raw training in my hometown',
    duration: '12:05',
    views: '28K',
    thumb: '🌴',
    color: '#7B2FBE',
    category: 'Vlog',
  },
  {
    id: 'niMZcNk6ZtI',
    title: 'Mallar kambam 🤸‍♂️',
    subtitle: 'Mastering the ancient Indian art',
    duration: '10:40',
    views: '67K',
    thumb: '🤸‍♂️',
    color: '#2BA8C8',
    category: 'Traditional',
  },
  {
    id: 'OcDnrJUykpg',
    title: '2026 🚀',
    subtitle: 'The ultimate goals and evolution',
    duration: '20:15',
    views: '33K',
    thumb: '🚀',
    color: '#FF6B35',
    category: 'Vision',
  },
  {
    id: '77xex_Vixyw',
    title: 'Zero to Beero 🦁',
    subtitle: 'The complete physical transformation',
    duration: '9:50',
    views: '19K',
    thumb: '🦁',
    color: '#FFD700',
    category: 'Journey',
  },
];

function VideoCard({ v, i, inView }) {
  const [hovered, setHovered] = useState(false);
  const [playing, setPlaying] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: i * 0.1 }}
      className="video-card group"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {playing ? (
        <div className="aspect-video bg-black">
          <iframe
            width="100%"
            height="100%"
            src={`https://www.youtube.com/embed/${v.id}?autoplay=1`}
            title={v.title}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="w-full h-full"
          />
        </div>
      ) : (
        <div
          className="aspect-video flex items-center justify-center relative overflow-hidden cursor-pointer group/thumb"
          style={{
            background: `linear-gradient(135deg, ${v.color}15 0%, #111118 100%)`,
            border: `1px solid ${v.color}20`,
          }}
          onClick={() => setPlaying(true)}
        >
          {/* Thumbnail Image */}
          <motion.img
            src={`https://img.youtube.com/vi/${v.id}/maxresdefault.jpg`}
            alt={v.title}
            className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover/thumb:opacity-100 transition-opacity duration-300"
            animate={hovered ? { scale: 1.05 } : { scale: 1 }}
            transition={{ duration: 0.5 }}
            onError={(e) => { e.target.src = `https://img.youtube.com/vi/${v.id}/hqdefault.jpg`; }}
          />

          {/* Duration badge */}
          <div className="absolute bottom-2 right-2 bg-black/80 px-2 py-0.5 rounded text-xs font-accent text-white">
            {v.duration}
          </div>

          {/* Category badge */}
          <div
            className="absolute top-2 left-2 px-2 py-0.5 rounded text-xs font-accent font-bold uppercase"
            style={{ background: `${v.color}25`, color: v.color, border: `1px solid ${v.color}40` }}
          >
            {v.category}
          </div>

          {/* Hover play overlay */}
          <motion.div
            className="play-overlay"
            animate={{ opacity: hovered ? 1 : 0 }}
            transition={{ duration: 0.2 }}
          >
            <motion.div
              animate={hovered ? { scale: [1, 1.1, 1] } : {}}
              transition={{ duration: 0.6, repeat: Infinity }}
              className="w-16 h-16 rounded-full flex items-center justify-center"
              style={{
                background: `${v.color}cc`,
                boxShadow: `0 0 30px ${v.color}80`,
              }}
            >
              <Play size={24} fill="white" className="text-white ml-1" />
            </motion.div>
          </motion.div>
        </div>
      )}

      {/* Info */}
      <div className="p-4" style={{ borderTop: `1px solid ${v.color}15` }}>
        <h3 className="font-accent font-bold text-white text-sm md:text-base mb-1">{v.title}</h3>
        <p className="font-body text-white/40 text-xs mb-2">{v.subtitle}</p>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 text-white/30 text-xs">
            <Eye size={12} />
            <span>{v.views} views</span>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            onClick={() => setPlaying(true)}
            className="ml-auto flex items-center gap-1 px-3 py-1 rounded-full text-xs font-accent font-bold uppercase"
            style={{ background: `${v.color}15`, color: v.color, border: `1px solid ${v.color}30` }}
          >
            <Play size={10} />
            Watch
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}

export default function ContentSection() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="content" className="relative py-24 md:py-36 overflow-hidden" ref={ref}>
      <div className="absolute inset-0 bg-dark" />
      <div className="absolute top-0 left-0 right-0 h-px divider-red" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 glass-gold px-3 py-1.5 rounded-full mb-4">
            <Play size={12} className="text-gold" />
            <span className="text-gold text-xs font-accent tracking-widest uppercase">Content</span>
          </div>
          <h2 className="section-title text-5xl md:text-7xl text-gradient-fire mb-4">WATCH & LEARN</h2>
          <p className="font-body text-white/50 max-w-xl mx-auto">
            Real content. Real results. Follow the journey on YouTube.
          </p>
        </motion.div>

        {/* Video grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {VIDEOS.map((v, i) => (
            <VideoCard key={i} v={v} i={i} inView={inView} />
          ))}
        </div>

        {/* YouTube CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.7 }}
          className="text-center mt-12"
        >
          <motion.a
            href="https://youtube.com/@Kisthenics"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-3 btn-primary glow-red"
            style={{ background: 'linear-gradient(135deg, #8B0000, #DC143C, #FF4444)' }}
          >
            <svg viewBox="0 0 24 24" fill="white" className="w-5 h-5">
              <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
            </svg>
            Subscribe on YouTube
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
