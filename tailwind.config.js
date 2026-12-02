/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './data/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        rr: {
          blue: '#2F5BFF',
          deep: '#1B3BD1',
          violet: '#7A4DFF',
          orange: '#FF7A18',
          sand: '#FFF4E4',
          sky: '#BFD7FF',
          ink: '#10173A',
          muted: '#6C7495',
          track: '#DDE4F8',
        },
        udemy: {
          purple: '#a435f0',
          dark: '#2d2f31',
          gray: '#f7f9fa',
          text: '#1c1d1f',
        },
        'ios-bg': '#F4F6FF',
        'ios-card': 'rgba(255, 255, 255, 0.6)',
        'ios-accent': '#2F5BFF',
        'ios-text': '#10173A',
        'ios-text-secondary': '#6C7495',
      },
      backdropBlur: {
        xs: '2px',
      },
      animation: {
        liquid: 'liquid 3s ease-in-out infinite',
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
