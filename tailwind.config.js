/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: '#29ABE2',
        sun: '#FBB03B',
        ink: '#17313B',
      },
    },
  },
  plugins: [],
}
