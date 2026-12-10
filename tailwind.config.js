const c = (v) => `rgb(var(--${v}) / <alpha-value>)`;

export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: { extend: {
    colors: { bg: c('bg'), surface: c('surface'), primary: c('primary'), accent: c('accent'), ink: c('ink'), muted: c('muted'), line: c('line'), neon: c('neon'), bar: c('bar'), chip: c('chip') },
    fontFamily: { display:['Sora','system-ui','sans-serif'], sans:['Inter','system-ui','sans-serif'] },
    boxShadow: { glow: 'var(--sh-glow)', neon: 'var(--sh-neon)', 'neon-lg': 'var(--sh-neon-lg)' }
  } },
  plugins: []
};