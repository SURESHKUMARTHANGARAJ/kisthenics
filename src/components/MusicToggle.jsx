import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Music, VolumeX } from 'lucide-react';

export default function MusicToggle() {
  const [playing, setPlaying] = useState(false);
  const [visible, setVisible] = useState(false);
  const audioRef = useRef(null);

  // Show music toggle after a few seconds
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 4000);
    return () => clearTimeout(t);
  }, []);

  // Generate a simple ambient audio using Web Audio API (no external file needed)
  const audioCtxRef = useRef(null);
  const gainRef = useRef(null);
  const oscillatorsRef = useRef([]);

  const startMusic = () => {
    if (!audioCtxRef.current) {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      audioCtxRef.current = ctx;

      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(0.04, ctx.currentTime);
      masterGain.connect(ctx.destination);
      gainRef.current = masterGain;

      // Create ambient drone — deep bass + harmonics (anime-style)
      const freqs = [55, 110, 165, 220, 330];
      freqs.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const oscGain = ctx.createGain();
        osc.type = i === 0 ? 'sawtooth' : 'sine';
        osc.frequency.setValueAtTime(freq, ctx.currentTime);
        oscGain.gain.setValueAtTime(0.3 / (i + 1), ctx.currentTime);
        osc.connect(oscGain);
        oscGain.connect(masterGain);
        osc.start();
        oscillatorsRef.current.push(osc);
      });

      // Add slow LFO modulation for "aura" feel
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.frequency.setValueAtTime(0.15, ctx.currentTime);
      lfoGain.gain.setValueAtTime(0.015, ctx.currentTime);
      lfo.connect(lfoGain);
      lfoGain.connect(masterGain.gain);
      lfo.start();
      oscillatorsRef.current.push(lfo);
    } else {
      audioCtxRef.current.resume();
    }
  };

  const stopMusic = () => {
    audioCtxRef.current?.suspend();
  };

  const toggle = () => {
    if (playing) {
      stopMusic();
    } else {
      startMusic();
    }
    setPlaying(!playing);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 80 }}
          className="fixed bottom-6 left-6 z-50 flex items-center gap-3"
        >
          {/* Label */}
          <AnimatePresence>
            {playing && (
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="glass-gold px-3 py-1.5 rounded-full flex items-center gap-2"
              >
                {/* Animated bars */}
                <div className="flex items-end gap-[2px] h-4">
                  {[1, 2, 3, 4].map((b) => (
                    <motion.div
                      key={b}
                      className="w-[3px] rounded-full bg-gold"
                      animate={{ height: ['4px', '14px', '6px', '12px', '4px'] }}
                      transition={{
                        duration: 0.8,
                        repeat: Infinity,
                        delay: b * 0.15,
                        ease: 'easeInOut',
                      }}
                    />
                  ))}
                </div>
                <span className="font-accent text-gold text-xs tracking-widest uppercase">Aura Active</span>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Toggle button */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={toggle}
            className="w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300"
            style={{
              background: playing
                ? 'linear-gradient(135deg, #B8960C, #FFD700)'
                : 'rgba(255,255,255,0.05)',
              border: `1px solid ${playing ? 'rgba(255,215,0,0.5)' : 'rgba(255,255,255,0.1)'}`,
              boxShadow: playing
                ? '0 0 20px rgba(255,215,0,0.4), 0 0 40px rgba(255,215,0,0.2)'
                : 'none',
            }}
            title={playing ? 'Stop ambient music' : 'Play anime ambient music'}
          >
            {playing ? (
              <Music size={18} className="text-dark" />
            ) : (
              <VolumeX size={18} className="text-white/50" />
            )}
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
