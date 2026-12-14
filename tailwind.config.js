/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        mineral: {
          white: '#FFFFFF',
          limestone: '#F4F5F3',
          raised: '#EAECE8',
          border: '#E2E5E3',
          strong: '#C8CECB',
        },
        obsidian: {
          DEFAULT: '#0E1615',
          raised: '#162220',
          soft: '#1F2F2C',
        },
        tealbrand: {
          DEFAULT: '#0F6E66',
          hover: '#0A524C',
          soft: '#E6F2F0',
          light: '#7DD3C8',
        },
        bronze: {
          DEFAULT: '#9A6B2F',
          light: '#D4A96A',
          soft: '#F5EFE6',
        },
        /* Remapped semantic aliases so preserved sections & inner pages inherit the new palette cleanly */
        surface: {
          white: '#FFFFFF',
          ice: '#F4F5F3',
          sky: '#EAECE8',
          mist: '#E2E5E3',
        },
        azure: {
          DEFAULT: '#0F6E66',
          bright: '#7DD3C8',
          deep: '#0A524C',
          royal: '#0E1615',
          border: '#DDE2E0',
          soft: '#E6F2F0',
        },
        ink: {
          DEFAULT: '#111817',
          muted: '#3F4A48',
          soft: '#626E6B',
        },
      },
      fontFamily: {
        serif: ['"Newsreader"', 'Georgia', 'serif'],
        display: ['"Newsreader"', 'Georgia', 'serif'],
        sans: ['"Instrument Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      backgroundImage: {
        'glacier-dark': 'linear-gradient(180deg, #0E1615 0%, #162220 100%)',
        'glacier-dark-hover': 'linear-gradient(180deg, #162220 0%, #0E1615 100%)',
      },
      boxShadow: {
        'editorial': '0 8px 24px -12px rgba(17, 24, 23, 0.08)',
        'glass': '0 8px 24px -12px rgba(17, 24, 23, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.90)',
        'glass-dark': '0 12px 32px -14px rgba(14, 22, 21, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.12)',
      },
      spacing: {
        'section': 'clamp(3.25rem, 5.5vw, 5.25rem)',
        'section-sm': 'clamp(2rem, 3.5vw, 3rem)',
      },
      transitionTimingFunction: {
        'silk': 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      keyframes: {
        'pond-ring': {
          '0%': { transform: 'translate(-50%, -50%) scale(0.12)', opacity: '0.82' },
          '100%': { transform: 'translate(-50%, -50%) scale(2.8)', opacity: '0' },
        },
      },
      animation: {
        'pond-ring': 'pond-ring 1.5s cubic-bezier(0.22, 1, 0.36, 1) forwards',
      },
    },
  },
  plugins: [],
};
