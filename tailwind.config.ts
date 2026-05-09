import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#08111f",
        graphite: "#101827",
        signal: "#2dd4bf",
        amberline: "#f59e0b",
        rosewire: "#fb7185"
      },
      boxShadow: {
        "panel": "0 18px 60px rgba(8, 17, 31, 0.16)"
      }
    }
  },
  plugins: []
};

export default config;
