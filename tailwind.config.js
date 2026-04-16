const oeceConfig = require('oece-ui/styles/tailwind.config.js');

/** @type {import('tailwindcss').Config} */
module.exports = {
  // Heredar toda la configuración de oece-ui
  ...oeceConfig,
  content: [
    "./src/**/*.{html,ts}"
  ]
}