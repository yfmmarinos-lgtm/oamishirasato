import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: '#152A4E',   // ロゴ文字「大網白里市」
          blue: '#2F6FE0',   // メインアクセントブルー（ボタン・リンク・アクティブ状態）
          'blue-dark': '#1E52B8',
          'blue-light': '#EAF1FD',
          gold: '#F2A93B',   // 王冠・「今週の1枚」バッジ
        },
        category: {
          sea: '#4A93D9',
          sun: '#F5A94D',
          nature: '#57B37B',
          flower: '#EE86AE',
          shrine: '#9B84DD',
          park: '#6FBF7B',
          gourmet: '#F0955A',
          event: '#F27FA0',
          spot: '#9AA6B8',
        },
        surface: {
          DEFAULT: '#FFFFFF',
          soft: '#F6F8FB',
          border: '#E7EBF1',
        },
      },
      fontFamily: {
        sans: [
          '"Hiragino Kaku Gothic ProN"',
          '"Hiragino Sans"',
          '"Yu Gothic"',
          '"Noto Sans JP"',
          'sans-serif',
        ],
      },
      borderRadius: {
        card: '16px',
        pill: '999px',
      },
      boxShadow: {
        card: '0 4px 16px rgba(21, 42, 78, 0.08)',
        'card-hover': '0 10px 28px rgba(21, 42, 78, 0.14)',
        pop: '0 8px 24px rgba(47, 111, 224, 0.28)',
      },
      keyframes: {
        'fade-in': {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in-up': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'scale-pop': {
          '0%': { transform: 'scale(1)' },
          '40%': { transform: 'scale(1.35)' },
          '100%': { transform: 'scale(1)' },
        },
        'toast-in': {
          '0%': { opacity: '0', transform: 'translate(-50%, 16px)' },
          '100%': { opacity: '1', transform: 'translate(-50%, 0)' },
        },
        'slide-fade': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-400px 0' },
          '100%': { backgroundPosition: '400px 0' },
        },
      },
      animation: {
        'fade-in': 'fade-in 0.5s ease-out both',
        'fade-in-up': 'fade-in-up 0.6s cubic-bezier(0.22, 1, 0.36, 1) both',
        'scale-pop': 'scale-pop 0.35s ease-out',
        'toast-in': 'toast-in 0.35s cubic-bezier(0.22, 1, 0.36, 1) both',
        'slide-fade': 'slide-fade 0.6s ease-out both',
        shimmer: 'shimmer 1.6s infinite linear',
      },
    },
  },
  plugins: [],
};

export default config;
