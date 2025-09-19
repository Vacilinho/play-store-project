module.exports = {
  theme: {
    extend: {
      backgroundImage: theme => ({
        // define uma classe nova .bg-gradient-primary
        'gradient-primary': `linear-gradient(to right, ${theme('colors.blue.500')}, ${theme('colors.purple.500')})`,
        // outra classe
        'gradient-secondary': `linear-gradient(135deg, ${theme('colors.red.400')}, ${theme('colors.yellow.300')})`,
      }),
    },
  },
  plugins: [],
};