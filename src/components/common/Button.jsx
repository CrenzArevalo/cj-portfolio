import { Link } from 'react-router-dom';
const base = 'inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition duration-200 hover:-translate-y-0.5';
const styles = {
  primary: 'light-btn bg-primary text-white hover:shadow-glow hover:bg-blue-500',
  ghost: 'light-btn border border-neon/40 text-ink hover:border-neon hover:bg-primary hover:text-white hover:shadow-neon-lg',
};
export default function Button({ to, href, variant = 'primary', className = '', children, ...rest }) {
  const cls = `${base} ${styles[variant]} ${className}`;
  if (to) return <Link to={to} className={cls} {...rest}>{children}</Link>;
  const ext = href && /^https?:/.test(href);
  return <a href={href} className={cls} {...(ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})} {...rest}>{children}</a>;
}