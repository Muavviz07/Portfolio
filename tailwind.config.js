/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html"],
  theme: {
    extend: {
      colors: {
        'cream': '#F3F1EB',
        'charcoal': '#1a1a1a',
        'soft-black': '#111111',
        'accent-green': '#2DCD7A',
        'paper-warm': '#EFECE6',
      },
      fontFamily: {
        serif: ['Fraunces', 'serif'],
        sans: ['Manrope', 'sans-serif'],
      },
      animation: {
        'float-1': 'float 8s ease-in-out infinite',
        'float-2': 'float 10s ease-in-out 1s infinite',
        'float-3': 'float 12s ease-in-out 2s infinite',
        'float-4': 'float 9s ease-in-out 1.5s infinite',
        'bounce-heavy': 'bounce-heavy 1.2s infinite ease-in-out',
        'progress': 'progress 2s ease-in-out forwards',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0) rotate(0deg)' },
          '50%': { transform: 'translateY(-20px) rotate(2deg)' },
        },
        'bounce-heavy': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-25px)' },
        },
        'progress': {
          '0%': { width: '0%' },
          '100%': { width: '100%' },
        }
      }
    }
  },
  plugins: [],
}
