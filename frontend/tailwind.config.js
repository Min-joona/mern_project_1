/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'marvel-red': '#e23636',
                'marvel-blue': '#4a90e2',
                'dark-bg': '#0a0a0a',
                'glass-bg': 'rgba(255, 255, 255, 0.05)',
            },
            fontFamily: {
                'oswald': ['Oswald', 'sans-serif'],
                'inter': ['Inter', 'sans-serif'],
            },
        },
    },
    plugins: [],
}
