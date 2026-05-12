import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brown: {
          DEFAULT: "#371d0c",
          light: "#4D3425",
          dark: "#2A1508",
        },
        slate: {
          blue: "#7a9bb8",
          "blue-light": "#9BB5C9",
          "blue-dark": "#5F8299",
        },
        cream: {
          DEFAULT: "#f7f6f0",
          dark: "#eae8df",
        },
      },
      fontFamily: {
        heading: ['"Bodoni Moda"', "serif"],
        body: ['"Jost"', "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
