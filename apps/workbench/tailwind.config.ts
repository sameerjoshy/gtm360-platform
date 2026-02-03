import type { Config } from "tailwindcss";
import { tokens } from "@gtm360/ui/src/tokens";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    // Scan UI package for utility classes
    "../../packages/ui/src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: [tokens.fonts.sans.split(',')[0], 'sans-serif'],
        mono: [tokens.fonts.mono.split(',')[0], 'monospace'],
      },
      colors: {
        slate: tokens.colors.slate,
        // Map other tokens if needed, but Tailwind defaults are usually fine
      },
    },
  },
  plugins: [],
};
export default config;
