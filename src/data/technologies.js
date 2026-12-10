// status: 'used' | 'learning'. A "Learning" tag shows on anything marked 'learning'.
// logo: a Simple Icons URL. If it fails to load (or there is none), a monogram badge shows instead.
// To work offline, save the SVGs into public/icons/ and use e.g. logo: '/icons/react.svg'.
const si = (slug, hex = 'ffffff') => `https://cdn.simpleicons.org/${slug}/${hex}`;

export const categories = ['Frontend', 'Backend', 'Tools & Integrations'];

export const technologies = [
  { name: 'HTML5', category: 'Frontend', status: 'used', logo: si('html5', 'E34F26') },
  { name: 'CSS3', category: 'Frontend', status: 'used', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg' },
  { name: 'Tailwind CSS', category: 'Frontend', status: 'used', logo: si('tailwindcss', '06B6D4') },
  { name: 'JavaScript', category: 'Frontend', status: 'used', logo: si('javascript', 'F7DF1E') },
  { name: 'TypeScript', category: 'Frontend', status: 'used', logo: si('typescript', '3178C6') },
  { name: 'React', category: 'Frontend', status: 'used', logo: si('react', '61DAFB') },
  { name: 'Next.js', category: 'Frontend', status: 'used', logo: si('nextdotjs') },
  { name: 'React Router', category: 'Frontend', status: 'used', logo: si('reactrouter', 'CA4245') },
  { name: 'Three.js', category: 'Frontend', status: 'used', logo: si('threedotjs') },

  { name: 'Node.js', category: 'Backend', status: 'used', logo: si('nodedotjs', '5FA04E') },
  { name: 'Express.js', category: 'Backend', status: 'used', logo: si('express') },
  { name: 'REST APIs', category: 'Backend', status: 'used' },
  { name: 'JSON', category: 'Backend', status: 'used', logo: si('json') },
  { name: 'SQL', category: 'Backend', status: 'used' },
  { name: 'SQLite', category: 'Backend', status: 'used', logo: si('sqlite', '0F80CC') },
  { name: 'Supabase', category: 'Backend', status: 'used', logo: si('supabase', '3FCF8E') },
  { name: 'Firebase', category: 'Backend', status: 'used', logo: si('firebase', 'FFCA28') },
  { name: 'C++', category: 'Backend', status: 'used', logo: si('cplusplus', '659AD2') },

  { name: 'Git', category: 'Tools & Integrations', status: 'used', logo: si('git', 'F05032') },
  { name: 'Figma', category: 'Tools & Integrations', status: 'used', logo: si('figma', 'F24E1E') },
  { name: 'Vite', category: 'Tools & Integrations', status: 'used', logo: si('vite', '646CFF') },
  { name: 'API Integration', category: 'Tools & Integrations', status: 'used' },
];
