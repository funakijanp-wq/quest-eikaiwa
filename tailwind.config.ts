import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        'dot':   ['DotGothic16', 'sans-serif'],
        'pixel': ['Press Start 2P', 'monospace'],
        'sans':  ['Noto Sans JP', 'sans-serif'],
        // backward compat aliases
        'cinzel-deco': ['Press Start 2P', 'monospace'],
        'cinzel':      ['DotGothic16', 'sans-serif'],
        'noto':        ['Noto Sans JP', 'sans-serif'],
      },
      colors: {
        'g-bg':     '#0f1923',
        'g-card':   '#1a2535',
        'g-card2':  '#1e2d42',
        'g-gold':   '#FFD700',
        'g-gold2':  '#FFA500',
        'g-green':  '#4ade80',
        'g-green2': '#22c55e',
        'g-blue':   '#60a5fa',
        'g-red':    '#f87171',
        'g-text':   '#f1f5f9',
        'g-text2':  '#94a3b8',
        'g-text3':  '#475569',
        // legacy keys still used in some components
        'g-bg2':    '#1a2535',
        'g-panel':  '#1a2535',
        'g-panel2': '#1e2d42',
        'g-border': 'rgba(255,255,255,0.07)',
        'g-gold2-old': '#FFA500',
        'g-blue2':  '#93c5fd',
        'g-purple': '#c084fc',
      },
      maxWidth: { 'app': '430px' },
      borderRadius: { 'app': '20px' },
      animation: {
        fire:      'fire 1.5s ease-in-out infinite',
        'fade-up': 'fadeUp 0.3s ease',
        'scale-in':'scaleIn 0.3s ease',
        pulse:     'pulse 1.5s ease infinite',
        bounce:    'bounce 1s ease infinite',
      },
    },
  },
  plugins: [],
}

export default config
