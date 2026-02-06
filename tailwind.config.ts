import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          bg: '#0A0A0A',
          secondary: '#1A1A1A',
          card: '#242424',
          accent: '#0066FF',
          text: '#FFFFFF',
          muted: '#A0A0A0',
        },
        score: {
          low: '#EF4444',
          medium: '#F59E0B',
          high: '#22C55E',
          top: '#F59E0B',
        },
      },
      fontFamily: {
        heebo: ['Heebo', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
