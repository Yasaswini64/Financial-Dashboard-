/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class", // ✅ enables manual dark mode

  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],

  theme: {
    extend: {
      animation: {
        "fade-in-up": "fadeInUp 0.6s ease-out forwards",
      },
    },
  },

  plugins: [],
};
