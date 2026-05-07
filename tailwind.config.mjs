/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,ts,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        bg:      '#1a1a2e',
        surface: '#16213e',
        border:  '#0f3460',
        coral:   '#e8916a',
        violet:  '#c084fc',
        textprimary: '#f5f0eb',
        textmuted:   '#9ca3af',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
    },
  },
  plugins: [],
};
