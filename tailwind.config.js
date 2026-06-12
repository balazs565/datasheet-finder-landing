/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#04060d',
          900: '#070b16',
          850: '#0a1020',
          800: '#0e1628',
          700: '#16203a',
        },
        accent: {
          blue: '#3b82f6',
          cyan: '#22d3ee',
          sky: '#38bdf8',
        },
        // "Interactive datasheet" palette — printed-paper surfaces + ink.
        paper: {
          50: '#f8f7f3',
          100: '#f2f1ea',
          200: '#e9e7de',
          300: '#dcd9cd',
        },
        print: {
          ink: '#1a1d21',
          muted: '#43484f',
          faint: '#70767e',
          line: 'rgba(26,29,33,0.16)',
          hairline: 'rgba(26,29,33,0.10)',
          blue: '#10589f',
          stamp: '#1d6cb8',
          red: '#a93b31',
        },
        blueprint: {
          950: '#0a0f16',
          900: '#0d141d',
          line: 'rgba(96,165,250,0.07)',
        },
      },
      fontFamily: {
        sans: [
          'Inter',
          'Segoe UI',
          'system-ui',
          '-apple-system',
          'Helvetica Neue',
          'Arial',
          'sans-serif',
        ],
        // Redesigned (console) edition — applied on its root, so the classic
        // edition keeps Inter untouched.
        display: ['Space Grotesk', 'Segoe UI', 'system-ui', 'sans-serif'],
        mono: ['IBM Plex Mono', 'JetBrains Mono', 'SFMono-Regular', 'Consolas', 'monospace'],
      },
      maxWidth: {
        page: '76rem',
      },
      boxShadow: {
        glow: '0 0 40px -8px rgba(59, 130, 246, 0.45)',
        'glow-cyan': '0 0 48px -10px rgba(34, 211, 238, 0.4)',
        card: '0 1px 0 0 rgba(255,255,255,0.04) inset, 0 16px 40px -16px rgba(0,0,0,0.6)',
      },
      animation: {
        'mesh-a': 'mesh-a 26s ease-in-out infinite alternate',
        'mesh-b': 'mesh-b 32s ease-in-out infinite alternate',
        'mesh-c': 'mesh-c 38s ease-in-out infinite alternate',
        'grid-pan': 'grid-pan 28s linear infinite',
        caret: 'caret 1s step-end infinite',
        'spin-slow': 'spin 1.1s linear infinite',
      },
      keyframes: {
        'mesh-a': {
          '0%': { transform: 'translate3d(-6%, -4%, 0) scale(1)' },
          '100%': { transform: 'translate3d(8%, 6%, 0) scale(1.15)' },
        },
        'mesh-b': {
          '0%': { transform: 'translate3d(6%, 8%, 0) scale(1.1)' },
          '100%': { transform: 'translate3d(-8%, -6%, 0) scale(0.95)' },
        },
        'mesh-c': {
          '0%': { transform: 'translate3d(0%, 6%, 0) scale(0.95)' },
          '100%': { transform: 'translate3d(4%, -8%, 0) scale(1.12)' },
        },
        'grid-pan': {
          '0%': { backgroundPosition: '0 0' },
          '100%': { backgroundPosition: '64px 64px' },
        },
        caret: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
      },
    },
  },
  plugins: [],
};
