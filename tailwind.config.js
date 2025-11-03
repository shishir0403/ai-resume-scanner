/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#6366F1', // Indigo
          light: '#A5B4FC',
          dark: '#4F46E5',
        },
        accent: {
          DEFAULT: '#EC4899', // Pink
          light: '#F9A8D4',
          dark: '#BE185D',
        },
        background: '#0F172A', // Deep Navy
        surface: '#1E293B',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 20px rgba(99, 102, 241, 0.5)',
      },
    },
  },
  plugins: [require('@tailwindcss/forms')],
};
