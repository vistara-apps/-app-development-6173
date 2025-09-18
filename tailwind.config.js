/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(230, 20%, 95%)',
        accent: 'hsl(180, 100%, 40%)',
        primary: 'hsl(240, 80%, 50%)',
        surface: 'hsl(0, 0%, 100%)',
        textPrimary: 'hsl(230, 20%, 20%)',
        textSecondary: 'hsl(230, 20%, 50%)',
      },
      borderRadius: {
        lg: '16px',
        md: '10px',
        sm: '6px',
      },
      spacing: {
        sm: '8px',
        md: '12px',
        lg: '20px',
        xl: '40px',
      },
      boxShadow: {
        card: '0 4px 12px hsla(230, 20%, 20%, 0.1)',
        focus: '0 0 0 3px hsl(180, 100%, 40% / 0.5)',
      },
      animation: {
        'fade-in': 'fadeIn 0.25s cubic-bezier(0.25, 0.8, 0.25, 1)',
        'slide-up': 'slideUp 0.4s cubic-bezier(0.25, 0.8, 0.25, 1)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}