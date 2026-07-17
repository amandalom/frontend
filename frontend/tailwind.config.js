/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#12130F",       // near-black background, "case room"
        paper: "#F5F1E6",     // aged dossier paper
        parchment: "#EDE6D3",
        stampGreen: "#3F6C51", // VERIFIED stamp
        stampRed: "#B23A2E",   // SCAM ALERT stamp
        gold: "#D9A441",       // data / hash accent
        muted: "#8C8672",
      },
      fontFamily: {
        display: ["'Special Elite'", "monospace"],
        body: ["'IBM Plex Sans'", "sans-serif"],
        mono: ["'IBM Plex Mono'", "monospace"],
      },
    },
  },
  plugins: [],
};
