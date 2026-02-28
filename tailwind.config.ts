import type { Config } from "tailwindcss";

export default {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        'synapse': '#764FF9',
        'lilac': '#B19BFC',
        'algo-black': '#0E0628',
        'interface': '#F8F8F8',
      },
    },
  },
  plugins: [],
} satisfies Config;
