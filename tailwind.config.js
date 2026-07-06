/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./src/**/*.{js,jsx,ts,tsx}"],

  presets: [require("nativewind/preset")],

  theme: {
    extend: {
      colors: {
        primary: "#006A4E",
        secondary: "#F4F7F6",
        accent: "#FFD54F",

        success: "#16A34A",
        warning: "#F59E0B",
        danger: "#DC2626",

        background: "#F7F8FA",
        surface: "#FFFFFF",

        text: {
          primary: "#1E293B",
          secondary: "#64748B",
          light: "#94A3B8",
        },
      },

      borderRadius: {
        xl2: "20px",
        xl3: "28px",
      },

      boxShadow: {
        card: "0px 4px 10px rgba(0,0,0,0.08)",
      },
    },
  },

  plugins: [],
};
