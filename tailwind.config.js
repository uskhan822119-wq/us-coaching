/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],

  theme: {
    extend: {
      colors: {
        background: "#050816",
        surface: "#0B1120",
        primary: "#2563EB",
        secondary: "#22D3EE",
        accent: "#8B5CF6",
        success: "#22C55E",
        text: "#FFFFFF",
        "text-secondary": "#94A3B8",
        border: "rgba(255,255,255,0.08)"
      },

      fontFamily: {
        heading: ["Poppins", "sans-serif"],
        body: ["Inter", "sans-serif"],
        numbers: ["Space Grotesk", "monospace"]
      },

      backdropBlur: {
        xs: "2px"
      },

      animation: {
        float: "float 6s ease-in-out infinite",
        aurora: "aurora 15s ease-in-out infinite alternate",
        "pulse-slow": "pulse 4s infinite"
      },

      keyframes: {
        float: {
          "0%,100%": {
            transform: "translateY(0px)"
          },
          "50%": {
            transform: "translateY(-10px)"
          }
        },

        aurora: {
          "0%": {
            transform: "scale(1) rotate(0deg)"
          },
          "100%": {
            transform: "scale(1.1) rotate(5deg)"
          }
        }
      }
    }
  },

  plugins: []
}