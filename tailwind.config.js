/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-manrope)", "Inter", "system-ui", "sans-serif"]
      },
      colors: {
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
