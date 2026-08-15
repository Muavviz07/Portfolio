/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html"],
  theme: {
    extend: {
      colors: {
        'sage-primary': '#2d5a5a',
        'sage-green': '#2d5a5a',
        'blush-primary': '#d4b5c0',
        'blush-pink': '#d4b5c0',
        'sage-cream': '#F5F8F7',
        'blush-cream': '#FBF8F8',
        'charcoal': '#3a4a4a',
        'sage-gray': '#8a9a9a',
        'blush-gray': '#b8a9b3',
        'sage-dark': '#1d3a3a',
        'cream': '#F5F8F7',
        'paper-warm': '#FBF8F8',
        'soft-black': '#3a4a4a',
        'accent-green': '#2d5a5a',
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
