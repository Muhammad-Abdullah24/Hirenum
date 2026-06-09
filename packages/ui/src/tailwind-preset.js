/** @type {import('tailwindcss').Config} */
module.exports = {
  theme: {
    extend: {
      colors: {
        brand: {
          cyan: '#1BB8BD',
          magenta: '#DC0078',
        },
        cyan: {
          brand: '#1BB8BD',
        },
        magenta: {
          brand: '#DC0078',
        }
      },
      fontFamily: {
        roboto: ['var(--font-roboto)', 'Roboto', 'sans-serif'],
        montserrat: ['var(--font-montserrat)', 'Montserrat', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-brand': 'linear-gradient(135deg, #1BB8BD 0%, #DC0078 100%)',
      }
    }
  }
};
