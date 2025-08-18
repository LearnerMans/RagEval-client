/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'background-default': '#DCE1E4',
        'surface-default': '#FFFFFF',
        'sidebar': '#6F8390',
        'text-primary': '#1F2528',
        'text-secondary': '#6F8390',
        'text-onInteractive': '#F9FAFB',
        'interactive-primary': '#4B5563',
        'interactive-primaryHover': '#374151',
      },
      fontSize: {
        'h1': '28px',
        'h2': '22px',
        'body': '14px',
      },
      fontWeight: {
        'semiBold': 600,
      },
      spacing: {
        'small': '8px',
      },
      borderRadius: {
        'small': '8px',
        'medium': '12px',
      },
      boxShadow: {
        'default': '0 4px 12px rgba(0, 0, 0, 0.08)',
        'hover': '0 8px 20px rgba(0, 0, 0, 0.12)',
        'lg': '0 4px 15px rgba(0, 0, 0, 0.1)',
      },
      keyframes: {
        'fade-in-down': {
          '0%': {
            opacity: '0',
            transform: 'translateY(-10px)'
          },
          '100%': {
            opacity: '1',
            transform: 'translateY(0)'
          },
        }
      },
      animation: {
        'fade-in-down': 'fade-in-down 0.2s ease-out'
      },
      fontFamily: {
        sans: ['Poppins', 'sans-serif'],
      },
    },
  },
  plugins: [],
}