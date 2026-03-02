/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                paper: '#EDEBE4',
                primary: '#0A0A0A',
                accent: '#DC2626',
                'accent-warm': '#E85D3A',
                muted: '#6B6B63',
                'card-bg': '#E2DFD8',
                dark: '#1A1A17',
                light: '#FAFAF7',
            },
            fontFamily: {
                display: ['"Clash Display"', 'sans-serif'],
                body: ['"Space Grotesk"', 'sans-serif'],
                mono: ['"Space Mono"', 'monospace'],
            },
            animation: {
                'scroll': 'scroll 30s linear infinite',
                'pulse-dot': 'pulse-dot 2s ease-in-out infinite',
            },
            keyframes: {
                scroll: {
                    '0%': { transform: 'translateX(0)' },
                    '100%': { transform: 'translateX(-50%)' },
                },
                'pulse-dot': {
                    '0%, 100%': { opacity: '1', transform: 'scale(1)' },
                    '50%': { opacity: '0.5', transform: 'scale(0.8)' },
                },
            },
        },
    },
    plugins: [],
}
