import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#4CAF50", // 草绿
          dark: "#388E3C",
          light: "#81C784",
        },
        secondary: {
          DEFAULT: "#8D6E63", // 土褐
          light: "#A1887F",
        },
        accent: {
          DEFAULT: "#76C7F0", // 天空蓝
        },
      },
    },
  },
  plugins: [],
};

export default config;





