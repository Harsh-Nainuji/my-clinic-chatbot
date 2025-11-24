/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#2563EB', // Sapphire blue for key accents
        secondary: '#64748B', // Slate for supporting typography
        bgLight: '#F5F7FB', // Airy clinic background
        accent: '#F97316', // Warm coral for CTAs
        subtle: '#FFFFFF', // Card surfaces
        borderLight: 'rgba(148, 163, 184, 0.3)', // Diffused borders
        success: '#22C55E',
      },

      boxShadow: {
        soft: '0 18px 50px -24px rgba(37, 99, 235, 0.35)',
        glow: '0 0 0 1px rgba(148, 163, 184, 0.25), 0 35px 60px -32px rgba(15, 23, 42, 0.35)',
      },
    },
  },
  plugins: [],
}