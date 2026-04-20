import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LoadingScreen() {
  return (
    <motion.div
      className="loading-screen"
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.5 }}
    >
      {/* Energy rings */}
      <div className="relative flex items-center justify-center">
        <motion.div
          className="absolute w-32 h-32 rounded-full border-2 border-gold/30"
          animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0, 0.3] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
        <motion.div
          className="absolute w-24 h-24 rounded-full border-2 border-haki/30"
          animate={{ scale: [1, 1.4, 1], opacity: [0.4, 0, 0.4] }}
          transition={{ duration: 2, repeat: Infinity, delay: 0.3 }}
        />
        <div className="relative">
          <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-gold/40 z-10 relative">
            <img src="/logo.jpg" alt="Logo" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>

      {/* Title */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="text-center"
      >
        <div className="font-display text-5xl text-gradient-gold tracking-wider mb-2">
          KISTHENICS
        </div>
        <div className="font-accent text-xl text-gold/60 tracking-widest uppercase">
          Kishore
        </div>
      </motion.div>

      {/* Loading bar */}
      <motion.div className="w-48 h-1 bg-dark-border rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{ background: 'linear-gradient(90deg, #FFD700, #DC143C, #7B2FBE)' }}
          initial={{ width: '0%' }}
          animate={{ width: '100%' }}
          transition={{ duration: 2.2, ease: 'easeInOut' }}
        />
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 1, 0] }}
        transition={{ duration: 1.5, repeat: 1, delay: 0.5 }}
        className="font-accent text-gold/50 text-sm tracking-widest uppercase"
      >
        Charging Power...
      </motion.p>
    </motion.div>
  );
}
