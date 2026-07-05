import type { Config } from 'tailwindcss'
const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}','./components/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        background: '#0a0a0a',
        foreground: '#ffffff',
        muted: '#a1a1aa',
        accent: '#22d3ee',
        card: '#171717',
        border: '#27272a'
      }
    }
  },
  plugins: [],
}
export default config
