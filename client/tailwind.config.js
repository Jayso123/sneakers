/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        dark: '#07070F',
        surface: '#0E0E1C',
        surfaceHover: 'rgba(255,255,255,0.04)',
        primary: '#7C3AED',
        'neon-purple': '#A855F7',
        'neon-blue': '#2563EB',
        'neon-blue-light': '#60A5FA',
        'cyber-pink': '#EC4899',
        'cyber-pink-light': '#F472B6',
        'acid-green': '#10B981',
        white: '#F8FAFC',
        muted: '#94A3B8',
      },
      fontFamily: {
        display: ['Syne', 'sans-serif'],
        subheading: ['"Cabinet Grotesk"', 'sans-serif'],
        body: ['Satoshi', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'marquee': 'marquee 30s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 20px rgba(124,58,237,0.1)' },
          '100%': { boxShadow: '0 0 40px rgba(124,58,237,0.4)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        }
      }
    },
  },
  plugins: [],
}
