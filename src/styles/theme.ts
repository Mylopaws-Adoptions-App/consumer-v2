import { type Config } from 'tailwindcss';

export const theme = {
  colors: {
    // Primary
    primary: {
      DEFAULT: 'hsla(325, 61%, 25%, 1)',
      foreground: 'hsla(0, 0%, 100%, 1)',
    },

    // Secondary Colors
    secondary: {
      blue: {
        DEFAULT: 'hsla(177, 63%, 78%, 1)',
        foreground: 'hsla(0, 0%, 31%, 1)',
      },
      yellow: {
        DEFAULT: 'hsla(49, 99%, 71%, 1)',
        foreground: 'hsla(0, 0%, 31%, 1)',
      },
      green: {
        DEFAULT: 'hsla(154, 72%, 44%, 1)',
        foreground: 'hsla(0, 0%, 31%, 1)',
      },
      olive: {
        DEFAULT: 'hsla(80, 54%, 70%, 1)',
        foreground: 'hsla(0, 0%, 31%, 1)',
      },
      aqua: {
        DEFAULT: 'hsla(177, 99%, 27%, 1)',
        foreground: 'hsla(0, 0%, 100%, 1)',
      },
    },

    // Status Colors
    accent: {
      DEFAULT: 'hsla(325, 61%, 25%, 0.1)',
      foreground: 'hsla(0, 0%, 0%, 1)',
    },
    success: {
      DEFAULT: 'hsla(154, 72%, 44%, 1)',
      foreground: 'hsla(0, 0%, 100%, 1)',
    },
    warning: {
      DEFAULT: 'hsla(27, 100%, 46%, 1)',
      foreground: 'hsla(0, 0%, 100%, 1)',
    },
    error: {
      DEFAULT: 'hsla(352, 59%, 47%, 1)',
      foreground: 'hsla(0, 0%, 100%, 1)',
    },

    // Disabled States
    disabled: {
      ultraLight: {
        DEFAULT: 'hsla(0, 0%, 87%, 1)',
        foreground: 'hsla(0, 0%, 0%, 1)',
      },
      light: {
        DEFAULT: 'hsla(0, 0%, 78%, 1)',
        foreground: 'hsla(0, 0%, 0%, 1)',
      },
      medium: {
        DEFAULT: 'hsla(0, 0%, 63%, 1)',
        foreground: 'hsla(0, 0%, 0%, 1)',
      },
      dark: {
        DEFAULT: 'hsla(0, 0%, 51%, 1)',
        foreground: 'hsla(0, 0%, 0%, 1)',
      },
    },
  },
};
