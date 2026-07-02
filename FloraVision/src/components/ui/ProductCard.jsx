import { useInView } from '../../hooks/useInView';

export default function ProductCard({ name, description, price, image, index = 0 }) {
  const [ref, isInView] = useInView();

  return (
    <div
      ref={ref}
      className={`relative backdrop-blur-xl p-6 pt-36 pb-6 flex flex-col mt-24 group
        transition-all duration-500 hover:-translate-y-1
        ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
      style={{ transitionDelay: `${index * 150}ms` }}
      id={`product-card-${name.toLowerCase().replace(/\s+/g, '-')}`}
    >
      {/* Custom Wavy Glassmorphic Background */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <svg className="w-full h-full" viewBox="0 0 100 100" fill="none" preserveAspectRatio="none">
          <path
            d="M 0 12 Q 0 5 10 5 C 30 10, 70 10, 90 5 Q 100 5 100 12 L 100 90 Q 100 100 90 100 L 10 100 Q 0 100 0 90 Z"
            fill="rgba(255, 255, 255, 0.06)"
            stroke="rgba(255, 255, 255, 0.1)"
            strokeWidth="0.5"
            className="transition-all duration-500 group-hover:fill-white/[0.09] group-hover:stroke-white/15"
          />
        </svg>
      </div>
      {/* Floating Plant Image (transparent background PNG) */}
      <div className="absolute left-1/2 -translate-x-1/2 -top-24 w-52 h-52 pointer-events-none z-10">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-contain drop-shadow-[0_15px_30px_rgba(0,0,0,0.4)] hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
      </div>

      {/* Info */}
      <div className="flex flex-col flex-1 relative z-20">
        <h3 className="font-sans text-[22px] font-bold text-white mb-2 leading-tight">{name}</h3>
        <p className="text-sm text-white/60 leading-relaxed mb-6 flex-1 line-clamp-3">{description}</p>

        {/* Price & Cart */}
        <div className="flex items-center justify-between mt-auto pt-2">
          <span className="text-white font-sans text-xl font-bold">Rs. {price}/-</span>
          <button
            className="inline-flex items-center justify-center w-10 h-10 border border-white/20 rounded-xl
              bg-transparent text-white cursor-pointer transition-all duration-300
              hover:bg-white/10 hover:border-white/40"
            aria-label={`Add ${name} to cart`}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
