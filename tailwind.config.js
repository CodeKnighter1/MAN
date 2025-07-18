/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class', // yoki 'media' agar avtomatik dark mode istasang
  theme: {
    extend: {
      colors: {
        primary: '#0ea5e9',
        'dark-background': '#0f172a',
        'dark-card': '#1e293b',
        'light-background': '#f9fafb',
        'light-card': '#ffffff',
        background: "var(--background)",
        foreground: "var(--foreground)",
        card: "var(--card)",
        "card-foreground": "var(--card-foreground)",
        popover: "var(--popover)",
        "popover-foreground": "var(--popover-foreground)",
        primary: "var(--primary)",
        "primary-foreground": "var(--primary-foreground)",
        kategory: "var(--kategory)",
        "kategory-foreground": "var(--kategory-foreground)",
      },
      
      blur: {
        xs: '2px',
        sm: '4px',
        md: '6px',
        lg: '12px',
        xl: '20px',
      },
      backdropBlur: {
        sm: '4px',
        md: '8px',
        lg: '12px',
      },
      transitionProperty: {
        'height': 'height',
        'spacing': 'margin, padding',
      },
      
    },
  },
  plugins: [
    require('@tailwindcss/forms'), // inputlar uchun
    require('@tailwindcss/typography'),
    require('@tailwindcss/aspect-ratio'),
  ],
}
