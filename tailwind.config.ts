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
          blue: '#007DB8',
          blueDark: '#005A8D',
          cyan: '#36B5E5',
          navy: '#0A3D62',
          navyDark: '#062842',
          magenta: '#C42382',
          magentaDark: '#9E1968',
          plum: '#8C1D63',
          skySoft: '#F0F8FD',
          pinkSoft: '#FDF2F8',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
};

export default config;
