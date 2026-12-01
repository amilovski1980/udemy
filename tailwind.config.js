/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'ios-bg': '#F2F2F7',
        'ios-card': 'rgba(255, 255, 255, 0.7)',
        'ios-accent': '#007AFF',
        'ios-text': '#000000',
        'ios-text-secondary': '#8E8E93',
      },
      backdropBlur: {
        xs: '2px',
      },
      animation: {
        'liquid': 'liquid 3s ease-in-out infinite',
      },
      keyframes: {
        liquid: {
          '0%, 100%': { transform: 'scale(1) translateY(0)' },
          '50%': { transform: 'scale(1.05) translateY(-5px)' },
        },
      },
    },
  },
  plugins: [],
};
