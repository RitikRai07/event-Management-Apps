/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html",
    // Add any other paths to your template files here
  ],
  theme: {
    extend: {
      // Extend the default theme here
    },
  },
  plugins: [
    // Add any Tailwind CSS plugins here
  ],
  corePlugins: {
    preflight: true, // Keep this or set to false to disable base styles
  },
}