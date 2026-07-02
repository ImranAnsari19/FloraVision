export default function FeaturedPlantCard({ category, name, image, ctaText }) {
  return (
    <div className="relative w-[360px] shrink-0 mt-44 backdrop-blur-[24px] p-8 pt-32 pb-14 min-h-[460px] flex flex-col justify-end group transition-all duration-300 hover:-translate-y-1">
      
      {/* Custom Wavy Glassmorphic Background */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <svg className="w-full h-full" viewBox="0 0 100 100" fill="none" preserveAspectRatio="none">
          <path
            d="M 0 12 Q 0 5 10 5 C 30 10, 70 10, 90 5 Q 100 5 100 12 L 100 90 Q 100 100 90 100 L 10 100 Q 0 100 0 90 Z"
            fill="rgba(255, 255, 255, 0.06)"
            stroke="rgba(255, 255, 255, 0.1)"
            strokeWidth="0.5"
            className="transition-all duration-300 group-hover:fill-white/[0.09] group-hover:stroke-white/15"
          />
        </svg>
      </div>

      {/* Floating Plant Image */}
      <div className="absolute left-1/2 -translate-x-1/2 -top-[180px] w-[260px] h-[260px] z-30 pointer-events-none">
        <img 
          src={image} 
          alt={name} 
          className="w-full h-full object-contain drop-shadow-[0_25px_50px_rgba(0,0,0,0.6)] hover:scale-105 transition-transform duration-500" 
          loading="lazy" 
        />
      </div>

      {/* Card Content Wrapper */}
      <div className="relative z-10">
        {/* Category */}
        <p className="text-base text-white/60 mb-2.5 font-sans">{category}</p>

        {/* Name with chevron arrow */}
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-sans text-[26px] font-semibold text-white tracking-wide leading-tight">{name}</h3>
          <svg className="w-6 h-6 text-white/80 shrink-0 ml-2" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 5l7 7-7 7" />
          </svg>
        </div>

        {/* CTA Button */}
        <button className="w-full inline-flex items-center justify-center py-3 border border-white/40
          rounded-xl bg-transparent text-white text-lg font-sans font-medium cursor-pointer transition-all duration-300
          hover:bg-white/10">
          {ctaText}
        </button>

        {/* Pagination indicators */}
        <div className="flex items-center justify-center gap-2 mt-6">
          <span className="w-6.5 h-1.5 rounded-full bg-white" />
          <span className="w-1.5 h-1.5 rounded-full bg-white/35" />
          <span className="w-1.5 h-1.5 rounded-full bg-white/35" />
        </div>
      </div>
    </div>
  );
}
