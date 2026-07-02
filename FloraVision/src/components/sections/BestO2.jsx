import { useState } from 'react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { O2_PLANTS } from '../../lib/constants';
import Button from '../ui/Button';

export default function BestO2() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % O2_PLANTS.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + O2_PLANTS.length) % O2_PLANTS.length);
  };

  const currentPlant = O2_PLANTS[currentIndex];

  return (
    <section className="relative py-20" id="o2-plants">
      {/* Background accent glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
        
        {/* Section Title */}
        <div className="flex justify-center mb-16">
          <div className="relative px-8 py-3.5 inline-block">
            {/* Bottom-left corner gold bracket */}
            <div className="absolute bottom-0 left-0 w-12 h-6 border-l-2 border-b-2 border-gold rounded-bl-xl pointer-events-none" />
            
            {/* Top-right corner gold bracket */}
            <div className="absolute top-0 right-0 w-12 h-6 border-r-2 border-t-2 border-gold rounded-tr-xl pointer-events-none" />
            
            {/* Heading Text */}
            <h2 className="font-sans font-bold text-3xl md:text-[38px] text-text-primary tracking-wide text-center leading-none">
              Our Best o2
            </h2>
          </div>
        </div>

        {/* Card Container */}
        <div className="bg-white/[0.08] backdrop-blur-[30px] border border-white/12 rounded-[32px] overflow-hidden p-6 md:p-12 transition-all duration-500">
          <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
            
            {/* Left Column - Plant Image */}
            <div className="w-full lg:w-1/2 flex items-center justify-center">
              <div className="bg-primary rounded-[24px] p-6 w-full max-w-md aspect-square flex items-center justify-center relative overflow-hidden group">
                <div className="absolute inset-0 bg-radial-gradient(circle,rgba(42,90,48,0.25)_0%,transparent_75%)" />
                <img
                  src={currentPlant.image}
                  alt={currentPlant.title}
                  className="w-72 h-72 md:w-80 md:h-80 object-contain drop-shadow-[0_15px_30px_rgba(0,0,0,0.5)] transition-all duration-700 hover:scale-105"
                  key={currentPlant.id} /* Re-triggers entry animation */
                />
              </div>
            </div>

            {/* Right Column - Text & Pagination */}
            <div className="w-full lg:w-1/2 flex flex-col justify-between h-full min-h-[300px]">
              <div>
                <h3 className="font-sans text-2xl md:text-3.5xl font-medium text-text-primary leading-snug mb-6">
                  {currentPlant.title}
                </h3>
                <p className="text-sm text-text-secondary leading-relaxed mb-5">
                  {currentPlant.desc1}
                </p>
                <p className="text-sm text-text-secondary leading-relaxed mb-8">
                  {currentPlant.desc2}
                </p>
              </div>

              {/* Bottom Row - Explore + Pagination Controls */}
              <div className="flex items-center justify-between mt-auto">
                <Button variant="explore">Explore</Button>

                {/* Arrow pagination (e.g. < 01/04 >) */}
                <div className="flex items-center gap-6 text-white select-none">
                  <button
                    onClick={prevSlide}
                    className="p-2 border border-white/20 rounded-lg hover:bg-white/10 hover:border-white/40 cursor-pointer transition-all active:scale-95"
                    aria-label="Previous plant"
                  >
                    <FiChevronLeft size={20} />
                  </button>
                  
                  <span className="font-sans text-sm font-semibold tracking-wider">
                    {String(currentPlant.id).padStart(2, '0')}/{String(O2_PLANTS.length).padStart(2, '0')}
                  </span>

                  <button
                    onClick={nextSlide}
                    className="p-2 border border-white/20 rounded-lg hover:bg-white/10 hover:border-white/40 cursor-pointer transition-all active:scale-95"
                    aria-label="Next plant"
                  >
                    <FiChevronRight size={20} />
                  </button>
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* Slider Bottom Dots Indicators */}
        <div className="flex items-center justify-center gap-3 mt-10">
          {O2_PLANTS.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`h-2 rounded-full cursor-pointer transition-all duration-300 ${
                idx === currentIndex ? 'w-6 bg-white' : 'w-2 bg-white/30 hover:bg-white/50'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
