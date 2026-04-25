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
            brand: {
            yellow: "#F5C518",
            dark: "#0F0F0F",
            card: "#1A1A1A",
            muted: "#6B6B6B",
            border: "#2A2A2A",
            },
        },
        fontFamily: {
            display: ["var(--font-display)", "sans-serif"],
            body: ["var(--font-body)", "sans-serif"],
        },
        },
    },
    plugins: [],
    };

export default config;
