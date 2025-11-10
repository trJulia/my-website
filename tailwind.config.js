/** @type {import('tailwindcss').Config} */
export default {
    content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
    theme: {
      extend: {
        colors: {
          brand: {
            forest: "#153328",
            emerald: "#37573E",
            cream:   "#F5DABA",
            gold:    "#F0D18D",
            ink:     "#1C1C1F",
            bronze:  "#663B09",
          },
        },
      },
    },
    plugins: [],
  };
  