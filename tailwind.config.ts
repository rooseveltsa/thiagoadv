import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#0B0B0B",
          deep: "#000000",
          graphite: "#1E1E1E",
          panel: "#111111"
        },
        gold: {
          DEFAULT: "#B08D57",
          light: "#D6B36A",
          soft: "#8E7142"
        },
        snow: "#F5F5F5",
        muted: "#B8B8B8"
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Cormorant Garamond", "Playfair Display", "serif"],
        display: ["var(--font-display)", "Cinzel", "serif"],
        sans: ["var(--font-sans)", "Inter", "Montserrat", "system-ui", "sans-serif"]
      },
      letterSpacing: {
        wider2: "0.18em",
        wider3: "0.3em"
      },
      backgroundImage: {
        "radial-gold":
          "radial-gradient(ellipse at center, rgba(176,141,87,0.18) 0%, rgba(11,11,11,0) 60%)",
        "marble-dark":
          "linear-gradient(135deg, #0B0B0B 0%, #131313 40%, #0B0B0B 100%)",
        "gold-line":
          "linear-gradient(90deg, rgba(176,141,87,0) 0%, rgba(176,141,87,0.9) 50%, rgba(176,141,87,0) 100%)"
      },
      boxShadow: {
        gold: "0 0 0 1px rgba(176,141,87,0.4), 0 12px 40px -10px rgba(176,141,87,0.25)",
        panel: "0 25px 60px -25px rgba(0,0,0,0.8)"
      },
      animation: {
        "fade-in": "fadeIn 0.9s ease-out both",
        "slide-up": "slideUp 0.9s ease-out both",
        "fade-in-slow": "fadeIn 1.6s ease-out both",
        "shine": "shine 6s linear infinite"
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" }
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        },
        shine: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" }
        }
      }
    }
  },
  plugins: []
};

export default config;
