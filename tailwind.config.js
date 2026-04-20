/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'gold': {
          DEFAULT: '#FFD700',
          light: '#FFE44D',
          dark: '#B8960C',
        },
        'crimson': {
          DEFAULT: '#DC143C',
          dark: '#8B0000',
          deep: '#4A0010',
        },
        'ocean': {
          DEFAULT: '#1A6B8A',
          light: '#2BA8C8',
          deep: '#0A2540',
        },
        'haki': {
          DEFAULT: '#7B2FBE',
          light: '#A855F7',
          glow: '#C084FC',
        },
        'dark': {
          DEFAULT: '#0A0A0F',
          card: '#111118',
          border: '#1E1E2E',
        },
      },
      fontFamily: {
        'display': ['"Bebas Neue"', 'cursive'],
        'body': ['"Inter"', 'sans-serif'],
        'accent': ['"Rajdhani"', 'sans-serif'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-slow': 'float 9s ease-in-out infinite',
        'pulse-gold': 'pulseGold 2s ease-in-out infinite',
        'haki-aura': 'hakiAura 3s ease-in-out infinite',
        'wave': 'wave 8s linear infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'spin-slow': 'spin 8s linear infinite',
        'bounce-slow': 'bounce 3s ease-in-out infinite',
        'glow-red': 'glowRed 2s ease-in-out infinite',
        'text-flicker': 'textFlicker 3s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        pulseGold: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(255,215,0,0.4)' },
          '50%': { boxShadow: '0 0 60px rgba(255,215,0,0.8), 0 0 100px rgba(255,215,0,0.3)' },
        },
        hakiAura: {
          '0%, 100%': { opacity: '0.6', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.05)' },
        },
        wave: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        glowRed: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(220,20,60,0.4)' },
          '50%': { boxShadow: '0 0 60px rgba(220,20,60,0.8), 0 0 100px rgba(220,20,60,0.3)' },
        },
        textFlicker: {
          '0%, 19%, 21%, 23%, 25%, 54%, 56%, 100%': { textShadow: '0 0 10px #FFD700, 0 0 20px #FFD700, 0 0 40px #FFD700' },
          '20%, 24%, 55%': { textShadow: 'none' },
        },
      },
      backgroundImage: {
        'hero-gradient': 'radial-gradient(ellipse at top, #1a0a2e 0%, #0A0A0F 60%)',
        'gold-gradient': 'linear-gradient(135deg, #B8960C, #FFD700, #FFE44D)',
        'fire-gradient': 'linear-gradient(135deg, #8B0000, #DC143C, #FF6B35)',
        'ocean-gradient': 'linear-gradient(135deg, #0A2540, #1A6B8A, #2BA8C8)',
        'haki-gradient': 'linear-gradient(135deg, #2D1B69, #7B2FBE, #A855F7)',
      },
    },
  },
  plugins: [],
}
