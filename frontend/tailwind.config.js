/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          orange: '#ff7a00',
          dark: '#0f172a',
          gray: '#64748b',
          light: '#f8fafc'
        }
      },
      boxShadow: {
        soft: '0 8px 30px rgba(15, 23, 42, 0.12)'
      }
    }
  },
  plugins: []
};
