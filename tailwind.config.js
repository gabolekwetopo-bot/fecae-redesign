/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f0f7f9', 100: '#dcebf0', 200: '#bcd7e1', 300: '#8ebacb', 400: '#5994ac',
          500: '#3b7690', 600: '#2c5f7a', 700: '#254d63', 800: '#234153', 900: '#213847',
        },
        warm: {
          50: '#fdfaf6', 100: '#f9f2e8', 200: '#f2e2cd', 300: '#e8ccab', 400: '#dcad80',
          500: '#d2915b', 600: '#c47a46', 700: '#a3623c', 800: '#854f36', 900: '#6d422f',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['Merriweather', 'Georgia', 'serif'],
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        }
      },
      animation: {
        'fade-in': 'fadeIn 0.8s ease-out forwards',
      }
    },
  },
  plugins: [],
}
