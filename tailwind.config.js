/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        charcoal: "#1a1a18",
        "deep-charcoal": "#0f0f0d",
        forest: "#2c3a2e",
        "forest-light": "#3d5141",
        "aged-gold": "#b8976a",
        "gold-light": "#d4b98a",
        "gold-pale": "#e8d5b8",
        cream: "#f5f0e8",
        "warm-white": "#faf7f2",
        linen: "#ede8df",
        stone: "#8a8478",
        muted: "#6b665d",
      },
      fontFamily: {
        cormorant: ['"Cormorant Garamond"', "serif"],
        baskerville: ['"Libre Baskerville"', "serif"],
        jost: ['"Jost"', "sans-serif"],
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "scroll-pulse": {
          "0%, 100%": { opacity: "0.4", transform: "scaleY(1)" },
          "50%": { opacity: "1", transform: "scaleY(1.3)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.8s ease forwards",
        "scroll-pulse": "scroll-pulse 2s ease infinite",
      },
    },
  },
  plugins: [],
};
