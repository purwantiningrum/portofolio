/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: '#1F6FD0', // warna primer (mengikuti langit biru)
          navy: '#0B2F66', // biru tua untuk hover / latar gelap
          sky: '#9CCBFF', // biru muda untuk aksen di atas latar gelap
          mist: '#EEF5FF', // biru sangat muda untuk latar lembut
          ink: '#0F172A', // hampir hitam untuk teks
        },
      },
      fontFamily: {
        script: ['Gloock', 'Georgia', 'serif'],
        display: ['Gloock', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 40px -12px rgba(15, 23, 42, 0.25)',
      },
      keyframes: {
        float: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
      animation: {
        float: 'float 5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
