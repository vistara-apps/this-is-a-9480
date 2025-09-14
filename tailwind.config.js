/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: 'hsl(220, 90%, 55%)',
        accent: 'hsl(160, 80%, 50%)',
        bg: 'hsl(220, 10%, 98%)',
        surface: 'hsl(0, 0%, 100%)',
        text: 'hsl(220, 15%, 15%)',
      },
      borderRadius: {
        sm: '4px',
        md: '8px',
        lg: '16px',
        xl: '24px',
      },
      spacing: {
        sm: '8px',
        md: '12px',
        lg: '16px',
        xl: '24px',
      },
      boxShadow: {
        card: '0 4px 16px hsla(220, 15%, 15%, 0.1)',
        modal: '0 8px 24px hsla(220, 15%, 15%, 0.2)',
      },
    },
  },
  plugins: [],
}