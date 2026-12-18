/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: { extend: {
    colors: { ink:'#1D1026', navy:'#2B1839', electric:'#E8501E', ice:'#FFF3E6' },
    fontFamily: { sans:['Inter','system-ui','sans-serif'], display:['Archivo','Inter','sans-serif'] }
  }},
  plugins: []
}
