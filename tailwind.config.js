/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx,ts,tsx}',
    './components/**/*.{js,jsx,ts,tsx}',
  ],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        // Backgrounds
        'app-bg': '#000000',
        'surface-card': '#121212',
        'surface-elevated': '#1C1C1E',
        'modal-overlay': 'rgba(0, 0, 0, 0.8)',
        // Primary
        'action-red': '#FF2D35',
        'action-red-gradient-start': '#FF3B30',
        'action-red-gradient-end': '#FF2D55',
        'action-hover': '#D6242C',
        // Secondary
        'accent-yellow': '#FFD700',
        'accent-orange': '#FF9500',
        'accent-green': '#00C853',
        'accent-blue': '#007AFF',
        // Text
        'text-primary': '#FFFFFF',
        'text-secondary': '#8E8E93',
        'text-tertiary': '#48484A',
        'text-inverse': '#FFFFFF',
        // Functional
        'success': '#00C853',
        'error': '#FF3B30',
        'warning': '#FFCC00',
        'inactive-toggle': '#39393D',
        'active-toggle': '#FF3B30',
      },
      spacing: {
        'screen-padding': '16px',
        'card-padding': '16px',
        'element-gap': '12px',
      },
      borderRadius: {
        'card': '16px',
        'button': '24px',
        'input': '12px',
      },
      fontSize: {
        'display-huge': ['48px', { lineHeight: '1.2', fontWeight: '500' }],
        'heading-1': ['28px', { lineHeight: '1.3', fontWeight: '700' }],
        'heading-2': ['20px', { lineHeight: '1.4', fontWeight: '600' }],
        'body-main': ['16px', { lineHeight: '1.5', fontWeight: '400' }],
        'caption': ['12px', { lineHeight: '1.4', fontWeight: '500', textTransform: 'uppercase' }],
      },
    },
  },
  plugins: [],
};

