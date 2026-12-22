import type { Config } from 'tailwindcss';
import forms from '@tailwindcss/forms';

const config: Config = {
  content: [
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/data/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'primary-light': '#FFFFFF',
        'secondary-light': '#F4F3EE',
        'ternary-light': '#E5E3DC',

        'primary-dark': '#0A0D10',
        'secondary-dark': '#11161D',
        'ternary-dark': '#1B232E',

        'coder-green': '#00FF88',
        'coder-green-dark': '#059669',
        'coder-cyan': '#38BDF8',
        'coder-amber': '#FACC15',
        'coder-border-dark': '#263242',
        'coder-border-light': '#1C2128',
      },
      fontFamily: {
        pixel: ['var(--font-silkscreen)', 'monospace'],
        sans: [
          'var(--font-jetbrains-mono)',
          'JetBrains Mono',
          'ui-monospace',
          'SFMono-Regular',
          'Menlo',
          'Monaco',
          'Consolas',
          'monospace',
        ],
        mono: [
          'var(--font-jetbrains-mono)',
          'JetBrains Mono',
          'ui-monospace',
          'SFMono-Regular',
          'Menlo',
          'Monaco',
          'Consolas',
          'monospace',
        ],
      },
      boxShadow: {
        'pixel-sm': '2px 2px 0px 0px #1C2128',
        pixel: '4px 4px 0px 0px #1C2128',
        'pixel-lg': '6px 6px 0px 0px #1C2128',
        'pixel-dark-sm': '2px 2px 0px 0px #00FF88',
        'pixel-dark': '4px 4px 0px 0px #00FF88',
        'pixel-dark-muted': '4px 4px 0px 0px #263242',
      },
      container: {
        padding: {
          DEFAULT: '1rem',
          sm: '2rem',
          lg: '4rem',
          xl: '5rem',
          '2xl': '7rem',
        },
      },
    },
  },
  plugins: [forms],
};

export default config;
