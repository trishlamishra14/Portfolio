import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: '#070014',
          2: '#0e0420',
        },
        text: '#F5F3FF',
        muted: '#8d83b0',
        neon: {
          1: '#A855F7', // electric purple
          2: '#EC4899', // hot pink
          3: '#22D3EE', // cyan
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        display: ['var(--font-grotesk)', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'neon-1': '0 12px 40px rgba(168,85,247,0.45)',
        'neon-2': '0 12px 40px rgba(236,72,153,0.4)',
      },
    },
  },
  plugins: [],
};

export default config;
