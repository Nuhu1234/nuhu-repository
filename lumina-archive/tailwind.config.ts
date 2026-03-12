import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        dark: {
          900: '#0a0a0a',
          800: '#1a1a2e',
          700: '#16213e',
          600: '#0f3460',
        },
        accent: {
          blue: '#00d4ff',
          purple: '#a78bfa',
        },
      },
      backdropBlur: {
        glass: '10px',
      },
      boxShadow: {
        glass: '0 8px 32px 0 rgba(31, 38, 135, 0.37)',
        glow: '0 0 20px rgba(0, 212, 255, 0.3)',
      },
      borderRadius: {
        glass: '10px',
      },
    },
  },
  plugins: [],
}
export default config