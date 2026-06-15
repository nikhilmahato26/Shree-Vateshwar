/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Royal Blue brand scale
        royal: {
          50: '#eef2ff',
          100: '#dce4ff',
          200: '#bccaff',
          300: '#90a6ff',
          400: '#6079f9',
          500: '#3d52ec',
          600: '#2541b2',
          700: '#1e3a8a',
          800: '#1b2f6b',
          900: '#192a57',
          950: '#101938',
        },
        // Light beige / cream scale
        beige: {
          50: '#fdfbf6',
          100: '#faf7f0',
          200: '#f5f1e8',
          300: '#ece4d3',
          400: '#dccdb0',
          500: '#cbb38c',
        },
        gold: '#c8a560',
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
        display: ['Sora', 'Plus Jakarta Sans', 'sans-serif'],
      },
      boxShadow: {
        glass: '0 8px 32px rgba(30, 58, 138, 0.18)',
        card: '0 10px 40px -12px rgba(30, 58, 138, 0.25)',
        float: '0 24px 60px -20px rgba(30, 58, 138, 0.45)',
      },
      backgroundImage: {
        'hero-grid':
          'radial-gradient(circle at 1px 1px, rgba(30,58,138,0.08) 1px, transparent 0)',
      },
      backgroundSize: {
        grid: '24px 24px',
      },
      borderRadius: {
        '4xl': '2rem',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        shimmer: {
          '100%': { transform: 'translateX(100%)' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        shimmer: 'shimmer 2.5s infinite',
      },
    },
  },
  plugins: [],
}
