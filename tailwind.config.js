import plugin from "tailwindcss/plugin";

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./*.{html,js}"],
  theme: {
    screens: {
      md: "48rem",
      xl: "75rem",
    },
    extend: {
      colors: {
        blue: {
          900: "#0b0d17",
          300: "#d0d6f9",
        },
      },
      fontFamily: {
        bellafair: ["Bellefair", "serif"],
        barlow: ["Barlow", "sans-serif"],
        "barlow-condensed": ["Barlow Condensed", "sans-serif"],
      },
    },
  },

  plugins: [
    plugin(function ({ addComponents, theme }) {
      const presets = {
        /* ---------------------------------
           TEXT PRESETS
        ----------------------------------- */
        ".text-preset-1": {
          fontFamily: theme("fontFamily.bellafair"),
          fontWeight: "400",
          fontSize: "clamp(5rem, -2.1111rem + 14.8148vw, 9rem)",
        },
        ".text-preset-2": {
          fontFamily: theme("fontFamily.bellafair"),
          fontWeight: "400",
          fontSize: "clamp(3.5rem, 2.0687rem + 6.1069vw, 5rem)",
          "@screen md": {
            fontSize: "clamp(5rem, 3.2222rem + 3.7037vw, 6rem)",
          },
        },
        ".text-preset-3": {
          fontFamily: theme("fontFamily.bellafair"),
          fontWeight: "400",
          fontSize: "clamp(1.5rem, 0.5458rem + 4.0712vw, 2.5rem)",
          "@screen md": {
            fontSize: "clamp(2.5rem, 0.7222rem + 3.7037vw, 3.5rem)",
          },
        },
        ".text-preset-4": {
          fontFamily: theme("fontFamily.bellafair"),
          fontWeight: "400",
          fontSize: "clamp(1.125rem, 0.7672rem + 1.5267vw, 1.5rem)",
          "@screen md": {
            fontSize: "clamp(1.5rem, 0.6111rem + 1.8519vw, 2rem)",
          },
        },
        ".text-preset-5": {
          fontFamily: theme("fontFamily['barlow-condensed']"),
          fontWeight: "400",
          fontSize: "clamp(1.25rem, 0.3611rem + 1.8519vw, 1.75rem)",
          letterSpacing: "4px",
          "@screen md": {
            letterSpacing: "15%",
          },
        },
        ".text-preset-6": {
          fontFamily: theme("fontFamily['barlow-condensed']"),
          fontWeight: "400",
          fontSize: "clamp(1rem, -0.3333rem + 2.7778vw, 1.75rem)",
          letterSpacing: "15%",
        },
        ".text-preset-7": {
          fontFamily: theme("fontFamily['barlow-condensed']"),
          fontWeight: "400",
          fontSize: "0.875rem",
        },
        ".text-preset-8": {
          fontFamily: theme("fontFamily['barlow-condensed']"),
          fontWeight: "400",
          fontSize: "clamp(0.875rem, 0.6528rem + 0.463vw, 1rem)",
          letterSpacing: "15%",
          "@screen xl": {
            letterSpacing: "2px",
          },
        },
        ".text-preset-8b": {
          fontFamily: theme("fontFamily['barlow-condensed']"),
          fontWeight: "700",
          fontSize: "clamp(0.875rem, 0.6528rem + 0.463vw, 1rem)",
          letterSpacing: "2.7px",
        },
        ".text-preset-9": {
          fontFamily: theme("fontFamily.barlow"),
          fontWeight: "400",
          fontSize: "clamp(0.9375rem, 0.8779rem + 0.2545vw, 1rem)",
          lineHeight: "1.8",
          "@screen md": {
            fontSize: "clamp(1rem, 0.7778rem + 0.463vw, 1.125rem)",
          },
        },
      };

      addComponents(presets);
    }),
  ],
};
