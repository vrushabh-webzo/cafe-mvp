/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FBF4E6',
        'cream-deep': '#F3E9D2',
        'matcha-dark': '#3E5F44',
        matcha: '#6E8F5E',
        'matcha-light': '#DCE8D5',
        apricot: '#F2A65A',
        ink: '#1F2A22',
      },
      fontFamily: {
        display: ['"Fraunces"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        script: ['"Caveat"', 'cursive'],
      },
      fontSize: {
        'fluid-hero': ['clamp(2.75rem, 6vw, 5rem)', { lineHeight: '1.02', letterSpacing: '-0.02em' }],
        'fluid-h1': ['clamp(2.25rem, 4.5vw, 3.6rem)', { lineHeight: '1.08', letterSpacing: '-0.02em' }],
        'fluid-h2': ['clamp(1.75rem, 3.2vw, 2.75rem)', { lineHeight: '1.14', letterSpacing: '-0.02em' }],
        'fluid-h3': ['clamp(1.25rem, 2vw, 1.625rem)', { lineHeight: '1.24', letterSpacing: '-0.02em' }],
        'fluid-body': ['clamp(1rem, 1.1vw, 1.125rem)', { lineHeight: '1.65' }],
        'fluid-sm': ['clamp(0.875rem, 0.95vw, 0.9375rem)', { lineHeight: '1.5' }],
      },
      borderRadius: {
        card: '24px',
        'card-sm': '18px',
        'card-lg': '28px',
      },
      boxShadow: {
        soft: '0 2px 10px -2px rgba(31, 42, 34, 0.05), 0 8px 24px -4px rgba(31, 42, 34, 0.04)',
        card: '0 4px 16px -4px rgba(31, 42, 34, 0.06), 0 16px 40px -8px rgba(31, 42, 34, 0.05)',
        elevated: '0 10px 28px -6px rgba(31, 42, 34, 0.08), 0 28px 60px -12px rgba(31, 42, 34, 0.08)',
        header: '0 4px 24px -6px rgba(31, 42, 34, 0.06)',
      },
      maxWidth: {
        prose: '65ch',
      },
    },
  },
  plugins: [],
}
