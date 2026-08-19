/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx,ts,tsx}', './components/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        primary: '#2F80ED',
        'primary-light': '#EAF2FD',
        success: '#219653',
        'success-light': '#E7F4EB',
        warning: '#F2994A',
        'warning-light': '#FDEEE2',
        danger: '#EF4444',
        'danger-light': '#FDECEC',
        accent: '#9B51E0',
        'accent-light': '#F3EAFB',
        surface: '#F3F4F6',
        border: '#E5E7EB',
        muted: '#6B7280',
        subtle: '#9CA3AF',
        ink: '#111827',
      },
    },
  },
  plugins: [],
};
