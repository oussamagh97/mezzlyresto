/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{ts,tsx,js,jsx}",
    "./components/**/*.{ts,tsx,js,jsx}",
  ],
  theme: {
    extend: {
      colors:{
        bg:"var(--bg)",
        surface:"var(--surface)",
        text:"var(--text)",
        muted:"var(--muted)",
        primary:"var(--primary)"
      },
      borderRadius:{ xl:"var(--radius)" },
      boxShadow:{ soft:"var(--shadow)" },
      fontFamily:{
        display: ['"Archivo Black"','Inter','system-ui','sans-serif'],
        body: ['Inter','system-ui','sans-serif']
      },
      maxWidth:{ wrap:"1200px" }
    }
  },
  plugins: []
}
