/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#040B16', // Deep nearly black blue
        surface: '#0A1526', // Slightly lighter dark blue
        surfaceHighlight: '#13233A', 
        primary: '#3B82F6', // Tech blue
        primaryDark: '#2563EB',
        primaryLight: '#60A5FA',
        accent: '#8B5CF6', // Purple for AI vibe
        text: '#F8FAFC', // Off white
        textMuted: '#94A3B8',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Outfit', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'tech-glow': 'conic-gradient(from 180deg at 50% 50%, #3B82F6 0deg, #8B5CF6 180deg, #3B82F6 360deg)',
      }
    },
  },
  plugins: [],
}
