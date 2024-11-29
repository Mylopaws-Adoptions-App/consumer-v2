/* eslint-disable @typescript-eslint/no-require-imports */
import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: 'var(--primary)',
          foreground: 'var(--primaryForeGround)',
        },
        accent: {
          DEFAULT: 'var(--accent)',
          foreground: 'var(--accentForeground)',
        },
        success: {
          DEFAULT: 'var(--success)',
          foreground: 'var(--successForeground)',
        },
        warning: {
          DEFAULT: 'var(--warning)',
          foreground: 'var(--warningForeground)',
        },
        error: {
          DEFAULT: 'var(--error)',
          foreground: 'var(--errorForeground)',
        },
        'secondary-blue': {
          DEFAULT: 'var(--secondaryBlue)',
          foreground: 'var(--secondaryBlueForeground)',
        },
        'secondary-yellow': {
          DEFAULT: 'var(--secondaryYellow)',
          foreground: 'var(--secondaryYellowForeground)',
        },
        'secondary-green': {
          DEFAULT: 'var(--secondaryGreen)',
          foreground: 'var(--secondaryGreenForeground)',
        },
        'secondary-olive': {
          DEFAULT: 'var(--secondaryOlive)',
          foreground: 'var(--secondaryOliveForeground)',
        },
        'secondary-aqua': {
          DEFAULT: 'var(--secondaryAqua)',
          foreground: 'var(--secondaryAquaForeground)',
        },
        'disabled-ultra-light': {
          DEFAULT: 'var(--disabledUltraLight)',
          foreground: 'var(--disabledUltraLightForeground)',
        },
        'disabled-light': {
          DEFAULT: 'var(--disabledLight)',
          foreground: 'var(--disabledLightForeground)',
        },
        'disabled-medium': {
          DEFAULT: 'var(--disabledMedium)',
          foreground: 'var(--disabledMediumForeground)',
        },
        'disabled-dark': {
          DEFAULT: 'var(--disabledDark)',
          foreground: 'var(--disabledDarkForeground)',
        },
      },
    },
  },
  plugins: [],
};

export default config;
