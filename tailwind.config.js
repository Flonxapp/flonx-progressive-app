/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      // one full screen below the phone's status bar / notch
      minHeight: {
        page: "calc(100dvh - env(safe-area-inset-top))",
      },
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        primary: "#FE6201",
        secondary: "#f6d860",
        accent: "#37cdbe",
        neutral: "#3d4451",
        "base-100": "#ffffff",
      },
     fontFamily: {
  clash: ["var(--clash-display)"],
  style: ["var(--font-style)"],
},
    },
  },
  plugins: [],
};
