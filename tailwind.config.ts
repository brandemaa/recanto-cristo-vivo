import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: "#1F458C",
          "blue-dark": "#153268",
          "blue-soft": "#EEF3FB",
          coral: "#EA6952",
          "coral-dark": "#B93E28",
          "coral-cta": "#C8452E",
          "coral-cta-hover": "#B23B26",
          "coral-light": "#FFB5A3",
          "coral-soft": "#FFF0EC",
          cream: "#FFFBEE",
          "cream-dark": "#F6EED8",
          green: "#62A845",
          "green-dark": "#2B6D2E",
          "green-soft": "#EFF8EA",
          ink: "#1A2538",
          muted: "#4F5D75",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        warm: "0 12px 32px -8px rgba(31, 69, 140, 0.10), 0 4px 12px -4px rgba(234, 105, 82, 0.08)",
        "warm-lg":
          "0 24px 48px -12px rgba(31, 69, 140, 0.16), 0 8px 20px -6px rgba(234, 105, 82, 0.10)",
      },
      borderRadius: {
        "4xl": "2rem",
      },
    },
  },
  plugins: [],
};

export default config;
