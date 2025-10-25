/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'tm-bg': '#f6f1eb',
        'tm-cream': '#efe6da',
        'tm-sugar': '#f4ede4',
        'tm-brown': '#5a4633',
        'tm-Accent': '#c7a17a'
      },
      fontFamily: {
        body: ['Inter', 'system-ui', 'sans-serif'],
        display: ['"Playfair Display"', 'serif']
      },
      borderRadius: {
        'xl2': '1.25rem'
      }
    },
  },
  plugins: [],
}
