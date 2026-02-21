import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  theme: {
    extend: {
      colors: {
        background: '#FFFFFF',
        accent: '#D4AF37',
        text: '#111111'
      }
    }
  },
  plugins: []
};

export default config;
