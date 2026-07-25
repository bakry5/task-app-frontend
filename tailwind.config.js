export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#EEF2EF',
        panel: '#FFFFFF',
        ink: '#1B2421',
        muted: '#6B7A75',
        primary: {
          DEFAULT: '#1F5D56',
          dark: '#173F3B',
          light: '#2E7B72',
        },
        todo: '#6B7280',
        progress: '#2F6FB0',
        done: '#2F8F5B',
        low: '#5B8A82',
        medium: '#C98A2B',
        high: '#C0512F',
      },
      fontFamily: {
        display: ['"Fraunces"', 'serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
};
