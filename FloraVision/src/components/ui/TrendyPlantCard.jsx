import { useInView } from '../../hooks/useInView';

export default function TrendyPlantCard({ title, description, price, image, imagePosition = 'left', index = 0 }) {
  const [ref, isInView] = useInView();
  const isLeft = imagePosition === 'left';

  return (
    <div
      ref={ref}
      className={`relative bg-white/[0.06] backdrop-blur-[24px] border border-white/10 rounded-[32px] mt-16 md:mt-24
        transition-all duration-700 hover:bg-white/[0.09] hover:border-white/15
        ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      <div className={`flex flex-col ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'} items-center min-h-[320px]`}>
        {/* Image column with overflow */}
        <div className="w-full md:w-1/2 flex items-center justify-center p-6 relative">
          <img
            src={image}
            alt={title}
            className={`w-64 h-64 md:w-[340px] md:h-[340px] object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,0.5)] 
              hover:scale-105 transition-transform duration-500 relative z-10
              ${isLeft 
                ? '-translate-y-14 md:-translate-y-20 md:-translate-x-12' 
                : '-translate-y-14 md:-translate-y-20 md:translate-x-12'
              }`}
            loading="lazy"
          />
        </div>

        {/* Content column */}
        <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center relative z-20">
          <h3 className="font-sans text-2xl md:text-[28px] font-bold text-white mb-4">
            {title}
          </h3>
          <p className="text-sm md:text-base text-white/70 leading-relaxed mb-6 max-w-md">
            {description}
          </p>
          <p className="text-white font-sans text-2xl md:text-3xl font-bold mb-6">
            Rs. {price}/-
          </p>
          <div className="flex items-center gap-4">
            <button className="border border-white/30 bg-[#1A301E]/40 hover:bg-[#1A301E]/70 text-white px-8 py-2.5 rounded-lg text-sm md:text-base font-sans font-medium transition-all duration-300 cursor-pointer">
              Explore
            </button>
            <button
              className="inline-flex items-center justify-center w-11 h-11 border border-white/30 rounded-lg
                bg-transparent text-white cursor-pointer transition-all duration-300
                hover:bg-white/10 hover:border-white/50"
              aria-label="Add to cart"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M8 9C8 6.5 9.8 4.5 12 4.5C14.2 4.5 16 6.5 16 9" />
                <path d="M5 9H19L17.8 19C17.6 20.1 16.7 21 15.6 21H8.4C7.3 21 6.4 20.1 6.2 19L5 9Z" />
                <path d="M10 12C10 13.1 10.9 14 12 14C13.1 14 14 13.1 14 12" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
