import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Dr. Mariana's elegant and soft color palette
        primary: {
          50: "#f7f6f4", // off-white
          100: "#ede9e3", // lighter off-white
          200: "#d9d1c7", // light warm gray
          300: "#c3b5a5", // medium warm gray
          400: "#a89682", // warm brown
          500: "#8b7355", // main warm brown
          600: "#7a6147", // darker warm brown
          700: "#65513c", // deep brown
          800: "#544335", // very deep brown
          900: "#47392f", // darkest brown
          DEFAULT: "#8b7355", // main warm brown
        },
        olive: {
          50: "#f6f7f2", // very light olive
          100: "#eaeee0", // light olive
          200: "#d4dcc1", // medium light olive
          300: "#b8c79a", // medium olive
          400: "#9bb076", // main olive green
          500: "#7d9454", // darker olive
          600: "#627742", // deep olive
          700: "#4e5c36", // very deep olive
          800: "#414a2f", // darkest olive
          900: "#393f2a", // almost black olive
          DEFAULT: "#9bb076", // main olive green
        },
        gold: {
          50: "#fefcf0", // very light gold
          100: "#fdf6d3", // light gold
          200: "#faeaa6", // medium light gold
          300: "#f5d670", // medium gold
          400: "#efc441", // main gold
          500: "#e7b429", // darker gold
          600: "#c7941e", // deep gold
          700: "#a0721b", // very deep gold
          800: "#835a1c", // darkest gold
          900: "#6f4a1b", // almost black gold
          DEFAULT: "#efc441", // main gold
        },
        gray: {
          50: "#fafafa", // off-white
          100: "#f5f5f5", // very light gray
          200: "#e5e5e5", // light gray
          300: "#d4d4d4", // medium light gray
          400: "#a3a3a3", // medium gray
          500: "#737373", // main gray
          600: "#525252", // darker gray
          700: "#404040", // deep gray
          800: "#262626", // very deep gray
          900: "#171717", // darkest gray
          DEFAULT: "#737373", // main gray
        },
        background: "#fafafa", // off-white background
        foreground: "#262626", // dark gray text
        muted: {
          DEFAULT: "#f5f5f5", // light gray
          foreground: "#737373", // medium gray
        },
      },
      fontFamily: {
        serif: ["Playfair Display", "Georgia", "Times New Roman", "serif"], // Elegant serif for headings
        sans: ["Inter", "system-ui", "-apple-system", "sans-serif"], // Clean sans-serif for body text
      },
      backgroundImage: {
        "gradient-elegant": "linear-gradient(135deg, #f7f6f4 0%, #ede9e3 100%)",
        "gradient-olive": "linear-gradient(135deg, #f6f7f2 0%, #eaeee0 100%)",
        "gradient-warm": "linear-gradient(135deg, #fefcf0 0%, #fdf6d3 100%)",
      },
      boxShadow: {
        elegant:
          "0 4px 6px -1px rgba(139, 115, 85, 0.1), 0 2px 4px -1px rgba(139, 115, 85, 0.06)",
        soft: "0 10px 15px -3px rgba(139, 115, 85, 0.1), 0 4px 6px -2px rgba(139, 115, 85, 0.05)",
      },
    },
  },
  plugins: [],
};

export default config;
