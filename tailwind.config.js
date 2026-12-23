/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: { night: "#081226", deck: "#102042", saffron: "#FF7A1A", electric: "#1E9BFF" },
      fontFamily: { display: ['"Anek Latin"', "sans-serif"], body: ["Mukta", "sans-serif"] },
      animation: { road: "road 1.2s linear infinite" },
      keyframes: { road: { to: { backgroundPositionX: "-80px" } } },
    },
  },
};
