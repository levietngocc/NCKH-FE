/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
    "./layout/**/*.{js,jsx}"      // 👈 QUAN TRỌNG: thêm dòng này
  ],
  theme: {
    extend: {
      colors: {
        mint: {
          50:  "#0A1931",
          100: "#B3CFE5",
          200: "#4A7FA7",
          300: "#1A3D63",
          400: "#1F6AFD",
          500: "#CCD0CF",
        }
      },
      boxShadow: { soft: "0 10px 25px rgba(0,0,0,.12)" },
      borderRadius: { pill: "2rem" },
    },
  },
  plugins: [],
};
