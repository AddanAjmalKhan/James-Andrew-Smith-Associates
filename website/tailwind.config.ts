import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ivory: "#F2EFE8",
        charcoal: "#252A30",
        graphite: "#353A40",
        champagne: { DEFAULT: "#B6A584", deep: "#6F6040" },
        soft: "#E8E6E1",
        ink: "#4a4f55",
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      fontSize: {
        "hero": ["clamp(2.5rem, 3.6vw + 0.5rem, 4.25rem)", { lineHeight: "1", letterSpacing: "-0.02em" }],
        "display-xl": ["clamp(2.4rem, 4.4vw, 4.25rem)", { lineHeight: "1.02", letterSpacing: "-0.02em" }],
        "display-lg": ["clamp(2rem, 3.4vw, 3.25rem)", { lineHeight: "1.05", letterSpacing: "-0.015em" }],
        "display-md": ["clamp(1.75rem, 2.6vw, 2.5rem)", { lineHeight: "1.1", letterSpacing: "-0.01em" }],
      },
      letterSpacing: { eyebrow: "0.2em" },
      maxWidth: { page: "1280px" },
      borderRadius: { arch: "9999px 9999px 0 0" },
      keyframes: {
        rise: { from: { opacity: "0", transform: "translateY(16px)" }, to: { opacity: "1", transform: "none" } },
      },
      animation: { rise: "rise .7s cubic-bezier(.2,.7,.2,1) both" },
    },
  },
  plugins: [],
};

export default config;
