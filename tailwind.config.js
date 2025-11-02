/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#f8f9fa", // Soft white
        secondary: "#e9ecef", // Light gray
        accent: "#d4edda", // Pastel green
        dark: "#495057", // Elegant dark gray
        light: "#ffffff", // Pure white
        pastelPink: "#fce4ec", // Pastel pink
        pastelBlue: "#e3f2fd", // Pastel blue
        pastelPurple: "#f3e5f5", // Pastel purple
      },
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
        serif: ['Playfair Display', 'serif'], // Elegant serif for headings
        mono: ['Fira Code', 'monospace'],
      },
      boxShadow: {
        'elegant': '0 10px 30px rgba(0, 0, 0, 0.1)',
        'premium': '0 20px 40px rgba(0, 0, 0, 0.05)',
      },
    },
  },
  plugins: [],
}
