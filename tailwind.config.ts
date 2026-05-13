import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#17201c",
        field: "#f7f4ed",
        line: "#ddd6ca",
        steel: "#52615b",
        action: "#1f7a5c",
        warning: "#c05621"
      },
      boxShadow: {
        panel: "0 18px 45px rgba(23, 32, 28, 0.08)"
      }
    }
  },
  plugins: []
};

export default config;
