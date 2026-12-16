import type { Config } from "tailwindcss";

const c = (name: string) => `rgb(var(--rgb-${name}) / <alpha-value>)`;

const config = {
  darkMode: ["class"],
  content: ["./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  prefix: "",
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", "-apple-system", "system-ui", "sans-serif"],
      },
      colors: {
        white: c("white"),
        page: c("page"),
        link: c("link"),
        grey: { DEFAULT: c("grey"), 2: c("grey-2") },
        line: c("line"),
        ink: c("ink"),
        sub: c("sub"),
        navy: c("navy"),
        brand: c("brand"),
        "brand-2": c("brand-2"),
        gold: c("gold"),
        "gold-deep": c("gold-deep"),
        red: c("red"),
        whatsapp: c("whatsapp"),

        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: { DEFAULT: "hsl(var(--primary))", foreground: "hsl(var(--primary-foreground))" },
        secondary: { DEFAULT: "hsl(var(--secondary))", foreground: "hsl(var(--secondary-foreground))" },
        destructive: { DEFAULT: "hsl(var(--destructive))", foreground: "hsl(var(--destructive-foreground))" },
        muted: { DEFAULT: "hsl(var(--muted))", foreground: "hsl(var(--muted-foreground))" },
        accent: { DEFAULT: "hsl(var(--accent))", foreground: "hsl(var(--accent-foreground))" },
        popover: { DEFAULT: "hsl(var(--popover))", foreground: "hsl(var(--popover-foreground))" },
        card: { DEFAULT: "hsl(var(--card))", foreground: "hsl(var(--card-foreground))" },
      },
      borderRadius: {
        tile: "var(--r-tile)",
        card: "var(--r-card)",
        input: "var(--r-input)",
        pill: "var(--r-pill)",
        lg: "var(--r-input)",
        md: "var(--r-input)",
        sm: "var(--r-input)",
      },
      boxShadow: {
        float: "var(--shadow-float)",
        sheet: "var(--shadow-sheet)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;

export default config;
