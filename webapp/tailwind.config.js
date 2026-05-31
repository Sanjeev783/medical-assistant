/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        'brand-purple': '#5C4B8E',
        'brand-purple-light': '#EFECF5',
        'brand-purple-dark': '#4A3B73',
        'brand-text': '#1F1735',
        'sidebar-bg': '#F4F2F8',
        'main-bg': '#FFFFFF',
        'safe-green': '#10B981',
        'warn-yellow': '#F59E0B',
        'crit-red': '#EF4444',
      }
    },
  },
  plugins: [],
}
