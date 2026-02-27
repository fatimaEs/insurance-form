/** @type {import('tailwindcss').Config} */
export default {
    content: ["./src/**/*.{js,ts,jsx,tsx}"],
    theme: {
      extend: {
        colors: {
          primary: {
            DEFAULT: "#0F8B8D",
            foreground: "#ffffff",
            hover: "#0c7375",
          },
  
          background: "#F5F5F5",
          card: "#FFFFFF",
  
          input: "#DADADA",
          muted: "#888888",
          disabled: "#E9E9E9",
  
          destructive: "#E11D48",
        },
  
        borderRadius: {
          xl2: "12px",
          card: "16px",
        },
  
        spacing: {
          field: "16px",
          section: "24px",
        },
  
        height: {
          field: "48px",
        },
  
        fontSize: {
          label: ["13px", "20px"],
          input: ["14px", "22px"],
          button: ["15px", "24px"],
        },
  
        boxShadow: {
          card: "0 10px 25px rgba(0,0,0,0.05)",
        },
      },
    },
    plugins: [],
  }