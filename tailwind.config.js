/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
        './src/components/**/*.{js,ts,jsx,tsx,mdx}',
        './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    ],
    theme: {
        extend: {
            colors: {
                background: 'hsl(var(--background))',
                foreground: 'hsl(var(--foreground))',
                primary: {
                    DEFAULT: '#6366f1',
                    foreground: '#ffffff',
                },
                secondary: {
                    DEFAULT: '#171717',
                    foreground: '#ffffff',
                },
                accent: {
                    DEFAULT: '#ec4899',
                    foreground: '#ffffff',
                },
                muted: {
                    DEFAULT: '#262626',
                    foreground: '#a3a3a3',
                },
                card: {
                    DEFAULT: '#171717',
                    foreground: '#ededed',
                },
                border: '#262626',
            },
            fontFamily: {
                sans: ['var(--font-sans)', 'sans-serif'],
            },
        },
    },
    plugins: [],
}
