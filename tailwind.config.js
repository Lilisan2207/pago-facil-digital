/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eff6ff',
          100: '#dbeafe',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
        },
        contrast: {
          light: '#FFFFFF',
          dark: '#1F2937',
        }
      },
      fontSize: {
        base: '18px', // Accesibilidad para adultos mayores
        lg: '20px',
        xl: '24px',
      },
      spacing: {
        'btn-min': '44px', // Botones accesibles
      }
    },
  },
  plugins: [],
}