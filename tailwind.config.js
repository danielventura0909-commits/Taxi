/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: NativeWind v4 requires preseting and pointing content to components & pages
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        taxi: {
          DEFAULT: '#F5C000',
          light: '#FFD733',
          dark: '#D4A300',
        },
        slate: {
          950: '#0B0F19',
        }
      },
      fontFamily: {
        sans: ['System'], // Default to system font or we can load google fonts
      }
    },
  },
  plugins: [],
}
