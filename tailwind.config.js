/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        atelier: {
          alabaster: '#FAF8F5',   // Main warm porcelain canvas
          mist: '#ECEEF0',        // Studio silver-grey mist
          silver: '#9DA3A8',      // Studio backdrop mid-silver
          ink: '#181A1D',         // Deep tuxedo obsidian
          slate: '#3D4249',       // Suit slate charcoal
          champagne: '#C8A97E',   // Warm foil gold
          blush: '#C98A78',       // Dried pampas terracotta blush
          ivory: '#F2ECE4',       // Soft draped silk ivory
          hairline: '#DED9D2',    // Architectural border
        },
        // Backward compatibility for Admin subcomponents
        vintage: {
          deepGreen: '#181A1D',
          green: '#3D4249',
          ruby: '#C98A78',
          gold: '#C8A97E',
          goldLight: '#F2ECE4',
          warmBg: '#FAF8F5',
          text: '#181A1D',
          textMuted: '#6E7278',
        },
      },
      fontFamily: {
        editorial: ['"Cormorant Garamond"', '"Playfair Display"', 'Georgia', 'serif'],
        serif: ['"Cormorant Garamond"', '"Playfair Display"', 'Georgia', 'serif'],
        cursive: ['"Pinyon Script"', '"Great Vibes"', 'cursive'],
        sans: ['"Plus Jakarta Sans"', '"Be Vietnam Pro"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
