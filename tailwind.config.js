/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx,ts,tsx}',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        primary: '#6366F1',
        'primary-dark': '#4F46E5',
        secondary: '#F1F5F9',
        accent: '#8B5CF6',
        success: '#10B981',
        warning: '#F59E0B',
        danger: '#EF4444',
        muted: '#94A3B8',
        card: '#FFFFFF',
        background: '#F8FAFC',
        border: '#E2E8F0',
        foreground: '#0F172A',
        'muted-foreground': '#64748B',
      },
      fontFamily: {
        sans: ['System'],
      },
    },
  },
  plugins: [],
};
