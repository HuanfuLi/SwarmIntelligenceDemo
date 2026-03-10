/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#050505',
        primary: '#FFFFFF',
        secondary: '#888888',
        accent: '#1A1A1A',
      },
      fontFamily: {
        heading: ['Space Grotesk', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      backgroundImage: {
        'glow-radial': 'radial-gradient(circle at center, rgba(255,255,255,0.08) 0%, transparent 60%)',
      }
    },
  },
  plugins: [],
}
