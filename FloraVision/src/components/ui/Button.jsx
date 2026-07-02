export default function Button({ children, variant = 'primary', className = '', icon, ...props }) {
  const base =
    'inline-flex items-center justify-center cursor-pointer font-sans transition-all duration-300 rounded-lg border-[1.5px]';

  const variants = {
    primary:
      'px-8 py-3 border-white/30 bg-transparent text-white text-[15px] font-medium tracking-wide hover:bg-white/10 hover:border-white/50 hover:-translate-y-0.5',
    explore:
      'px-7 py-2.5 border-white/30 bg-transparent text-white text-sm font-medium hover:bg-white/10 hover:border-white/50',
  };

  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...props}>
      {icon && <span className="mr-2">{icon}</span>}
      {children}
    </button>
  );
}
