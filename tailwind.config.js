/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#F5F2EA',
        charcoal: '#1A1A1A',
        silver: '#C0C0C0',
        cobalt: '#2563EB',
        'cobalt-dark': '#1E40AF',
        'cobalt-light': '#60A5FA',
        'gray-muted': '#8A8A8A',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
        display: ['Archivo', 'sans-serif'],
      },
      letterSpacing: {
        'tighter': '-0.05em',
        'super-tight': '-0.08em',
      },
      boxShadow: {
        'pixel': '4px 4px 0px 0px rgba(26,26,26,1)',
        'pixel-sm': '2px 2px 0px 0px rgba(26,26,26,1)',
        'pixel-lg': '8px 8px 0px 0px rgba(26,26,26,1)',
        'window': '12px 12px 0px 0px rgba(26,26,26,0.85)',
        'soft': '0 8px 32px rgba(26,26,26,0.08)',
      },
    },
  },
  plugins: [],
};