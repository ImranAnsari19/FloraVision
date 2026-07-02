import TestimonialCard from '../ui/TestimonialCard';
import FeaturedPlantCard from '../ui/FeaturedPlantCard';
import { HERO_DATA, FEATURED_PLANT, TESTIMONIAL } from '../../lib/constants';
import { useInView } from '../../hooks/useInView';

export default function Hero() {
  const [titleRef, titleInView] = useInView();
  const [plantRef, plantInView] = useInView();

  return (
    <section className="relative min-h-screen pt-20 overflow-hidden animate-fade-in" id="home">
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-accent/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-accent/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10 pt-16 lg:pt-24">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-8">
          {/* Left Content */}
          <div
            ref={titleRef}
            className={`flex-1 max-w-xl transition-all duration-1000
              ${titleInView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'}`}
          >
            <h1 className="font-sans font-bold text-6xl md:text-7xl lg:text-[84px] text-text-primary leading-[1.05] mb-6 tracking-tight">
              {HERO_DATA.title}
            </h1>
            <p className="text-white/80 text-base md:text-lg leading-relaxed mb-8 max-w-lg">
              {HERO_DATA.subtitle}
            </p>

            {/* CTA Buttons */}
            <div className="flex items-center gap-6 mb-12">
              <button className="border-2 border-white bg-transparent text-white px-9 py-3 rounded-[12px] text-[17px] font-sans font-semibold hover:bg-white/10 transition-all duration-300 cursor-pointer">
                {HERO_DATA.ctaText}
              </button>
              <div className="flex items-center gap-3">
                <button
                  className="inline-flex items-center justify-center w-[54px] h-[54px] rounded-full
                    border-2 border-white bg-transparent text-white cursor-pointer
                    transition-all duration-300 hover:bg-white/10 hover:scale-105"
                  aria-label="Play demo video"
                >
                  <svg className="w-5 h-5 fill-current text-white ml-0.5" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </button>
                <span className="text-[22px] font-hand-patrick text-white/90 tracking-wide mt-1">{HERO_DATA.demoText}</span>
              </div>
            </div>

            {/* Testimonial */}
            <div className="animate-fade-in-up" style={{ animationDelay: '0.6s', opacity: 0 }}>
              <TestimonialCard {...TESTIMONIAL} />
            </div>
          </div>

          {/* Right Content - Hero Plant Card */}
          <div
            ref={plantRef}
            className={`flex-1 relative flex items-center justify-center lg:justify-end lg:pr-8 transition-all duration-1000 delay-300
              ${plantInView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'}`}
          >
            {/* Glow behind card */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] h-[90%]
              bg-[radial-gradient(circle,rgba(42,90,48,0.25)_0%,transparent_70%)] rounded-full pointer-events-none" />

            <div className="relative z-10 animate-fade-in-up" style={{ animationDelay: '0.8s' }}>
              <FeaturedPlantCard {...FEATURED_PLANT} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
