/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        inter: ['Inter', 'sans-serif'],
      },
      animation: {
        'spin-slow': 'spin 6s linear infinite',
      },
      
      colors: {
        primary: "#6366F1",     // Indigo moderno
        secondary: "#8B5CF6",   // Violeta elegante
        accent: "#EC4899",      // Rosa vibrante
        neutral: "#1E293B",     // Azul grisáceo
        light: "#F1F5F9",       // Gris claro
        'purple-light': '#d8b4fe',
        'purple-mid': '#a78bfa',
        'purple-dark': '#8b5cf6',
      },
      boxShadow: {
        glow: "0 0 10px rgba(99, 102, 241, 0.7)",
      },
      animation: {
        'gradient-move': 'gradientMove 30s ease infinite',
        float: 'float 10s ease-in-out infinite alternate',
        twinkle: 'twinkle 4s ease-in-out infinite alternate',
        shoot: 'shoot 5s linear infinite',
        'spin-slow': 'spinSlow 6s linear infinite',
      },
      keyframes: {
        gradientMove: {
          '0%': { 'background-position': '0% 50%' },
          '50%': { 'background-position': '100% 50%' },
          '100%': { 'background-position': '0% 50%' },
        },
        float: {
          '0%': { transform: 'translateY(0) translateX(0)' },
          '100%': { transform: 'translateY(-20px) translateX(10px)' },
        },
        twinkle: {
          '0%': { opacity: '0.3', transform: 'scale(0.8)' },
          '50%': { opacity: '1', transform: 'scale(1.3)' },
          '100%': { opacity: '0.3', transform: 'scale(0.8)' },
        },
        shoot: {
  '0%': { transform: 'translateX(0) translateY(0) rotate(10deg)', opacity: '0' },
  '10%': { opacity: '1' },
  '90%': { transform: 'translateX(120vw) translateY(70vh) rotate(20deg)', opacity: '1' },
  '100%': { opacity: '0' },
},

        spinSlow: {
          from: { transform: 'rotate(0deg)' },
          to: { transform: 'rotate(360deg)' },
        },
      },
    },
  },
  plugins: [],
  important: true,
};
