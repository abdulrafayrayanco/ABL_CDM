/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'abl-blue': '#002147',
        'abl-orange': '#F58220',
        'abl-orange-hover': '#E0751C',
        'abl-gradient-start': '#E8F2FC',
        'abl-gradient-end': '#F5F9FD',
        'abl-success': '#00843D',
        'abl-error': '#C62828',
      },
      fontFamily: {
        sans: ['Inter', 'Arial', 'Helvetica', 'sans-serif'],
      },
      boxShadow: {
        'abl-card': '0 4px 20px rgba(0, 33, 71, 0.08)',
        'abl-card-hover': '0 8px 28px rgba(0, 33, 71, 0.12)',
        'abl-button': '0 2px 8px rgba(245, 130, 32, 0.25)',
      },
      borderRadius: {
        'abl': '12px',
        'abl-lg': '16px',
      },
      maxWidth: {
        'abl-card': '640px',
        'abl-card-wide': '672px',
      },
      minHeight: {
        'abl-card': '320px',
      },
    },
  },
  plugins: [],
}
