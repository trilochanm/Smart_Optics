import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          ink: '#163A63',
          inkDark: '#0E2847',
          blue: '#007DB8',
          sky: '#DCEEFB',
          ice: '#F4F9FD',
          pill: '#F1F6FB',
          magenta: '#CE278F',
          magentaDark: '#B01D78',
          pinkSoft: '#FCE7F5',
          pinkHighlight: '#FCE2F2',
          pinkBorder: '#F5C2E2',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
