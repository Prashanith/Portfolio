/** @type {import('tailwindcss').Config} */

import daisyui from "daisyui";
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#0C0A21",
        secondary: "#4248D2",
        tertiary: "#F1F5FF",
      },
      backgroundImage: {
        bgContact: "url('/bg/map.svg')",
        bgSport: "url('/bg/sport.webp')",
        bgFrost: "url('/bg/frost.svg')",
      },
    },
  },
  plugins: [daisyui],
};
