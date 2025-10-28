/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cyber: {
          dark: '#0A0A0F',
          blue: '#00FFFF',
          purple: '#8A2BE2',
          pink: '#FF00CC',
          yellow: '#FFD700',
          silver: '#C0C0C0',
        },
      },
      fontFamily: {
        orbitron: ['Orbitron', 'sans-serif'],
        rajdhani: ['Rajdhani', 'sans-serif'],
      },
      boxShadow: {
        'neon-blue': '0 0 15px rgba(0, 255, 255, 0.3)',
        'neon-purple': '0 0 15px rgba(138, 43, 226, 0.3)',
        'neon-pink': '0 0 15px rgba(255, 0, 204, 0.3)',
        'neon-yellow': '0 0 15px rgba(255, 215, 0, 0.3)',
      },
      animation: {
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        'pulse-glow': {
          '0%, 100%': { opacity: '1', boxShadow: '0 0 15px rgba(0, 255, 255, 0.3)' },
          '50%': { opacity: '0.8', boxShadow: '0 0 25px rgba(0, 255, 255, 0.6)' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
}
