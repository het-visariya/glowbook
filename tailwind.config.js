/** @type {import('tailwindcss').Config} */
module.exports = {
  // Light only, per the brand brief. The hero, booking and footer sections are
  // still dark — they use explicit `espresso` backgrounds, not a dark variant.
  // Kept as "class" (never applied) so a stray `dark:` utility can't be
  // switched on by the visitor's OS setting.
  darkMode: "class",
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}", "./data/**/*.js"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "sans-serif"],
        serif: ["var(--font-playfair)", "Playfair Display", "serif"],
      },
      colors: {
        // Champagne gold — buttons, highlights, active states. #B08D57 is 500.
        brand: {
          50: "#f9f6f0",
          100: "#f2eade",
          200: "#e4d5be",
          300: "#d3bb97",
          400: "#c1a376",
          500: "#b08d57",
          600: "#9a7947",
          700: "#7b6037",
          800: "#5f4a2b",
          900: "#4a3a21",
          950: "#2b2112",
        },
        // Deep wine — italic headline words, badges, hover. #7A2E3A is 600.
        accent: {
          50: "#fbf4f5",
          100: "#f7e8eb",
          200: "#edcfd4",
          300: "#dda6af",
          400: "#c46474",
          500: "#a63f50",
          600: "#7a2e3a",
          700: "#642630",
          800: "#4e1d25",
          900: "#3b171d",
          950: "#210d10",
        },
        // Espresso — hero, booking section, footer.
        espresso: {
          700: "#44403c",
          800: "#292524",
          900: "#1c1917",
          950: "#0f0d0c",
        },
        ivory: "#faf7f2",
      },
      animation: {
        "fade-in-up": "fadeInUp 0.8s cubic-bezier(0.2, 0.8, 0.2, 1) both",
        "fade-in": "fadeIn 1s ease-out both",
        "blur-in": "blurIn 0.8s ease-out both",
        "zoom-slow": "zoomSlow 20s linear infinite alternate",
      },
      keyframes: {
        fadeInUp: {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        blurIn: {
          "0%": { opacity: "0", filter: "blur(10px)" },
          "100%": { opacity: "1", filter: "blur(0)" },
        },
        zoomSlow: {
          "0%": { transform: "scale(1)" },
          "100%": { transform: "scale(1.1)" },
        },
      },
    },
  },
  plugins: [],
};
