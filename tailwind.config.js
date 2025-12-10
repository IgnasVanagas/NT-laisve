/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["'General Sans'", "sans-serif"],
        display: ["'Clash Display'", "sans-serif"],
      },
      colors: {
        sand: {
          50: "#fdfcf8",
          100: "#f9f6ef",
          200: "#f0eadd",
          300: "#e6dbc3",
          400: "#d6c4a0",
          500: "#c6ad80",
          600: "#b89b6b",
          700: "#9a7f55",
          800: "#7f6848",
          900: "#68553d",
        },
        stone: {
          800: "#292524",
          900: "#1c1917",
        },
        primary: "#B1330D",
        cream: "#F2ECDA",
        accent: {
          50: "#e6f7ff",
          100: "#c2ebff",
          200: "#8fd8ff",
          300: "#57c1ff",
          400: "#2aa8f5",
          500: "#1790d9",
          600: "#0f70af",
          700: "#0d598b",
          800: "#0f4b71",
          900: "#0f405f"
        }
      },
      boxShadow: {
        glass: "0 24px 80px rgba(15,64,95,0.15)"
      },
      blur: {
        base: "14px"
      },
      backdropBlur: {
        base: "14px"
      }
    }
  },
  plugins: []
};
