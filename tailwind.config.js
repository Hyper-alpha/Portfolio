/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        midnight: '#050816',
        violetGlow: '#8b5cf6',
        cyanGlow: '#22d3ee',
      },
      boxShadow: {
        glow: '0 0 40px rgba(139, 92, 246, 0.3)',
      },
    },
  },
  plugins: [],
};
