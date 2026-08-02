/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        /* संस्थेच्या लोगोमधूनच घेतलेले रंग */
        maroon: { DEFAULT: "#7F1D1D", dark: "#5C1313", deep: "#3D0C0C", light: "#9E2A2A" },
        gold:   { DEFAULT: "#D4A24C", light: "#EBC97F", dark: "#A97B28", pale: "#F6E7C6" },
        leaf:   { DEFAULT: "#3A7D44", dark: "#2A5C32" },
        ink:    { DEFAULT: "#1C1512", soft: "#2E211C" },
        cream:  { DEFAULT: "#FCF8F1", 200: "#F3EADA", 300: "#E4D5BC" },
      },
      fontFamily: {
        display: ['"Rozha One"', "Georgia", "serif"],
        body: ['"Mukta"', "system-ui", "sans-serif"],
        num: ['"Khand"', '"Mukta"', "sans-serif"],
      },
      maxWidth: { shell: "80rem" },
      keyframes: {
        marquee: { from: { transform: "translate3d(0,0,0)" }, to: { transform: "translate3d(-50%,0,0)" } },
        riseIn: { from: { opacity: 0, transform: "translate3d(0,18px,0)" }, to: { opacity: 1, transform: "none" } },
      },
      animation: { marquee: "marquee 38s linear infinite" },
    },
  },
  plugins: [],
};
