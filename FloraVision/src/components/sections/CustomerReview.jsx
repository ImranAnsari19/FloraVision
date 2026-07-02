import { FiStar } from 'react-icons/fi';
import { REVIEWS } from '../../lib/constants';
import { useInView } from '../../hooks/useInView';

export default function CustomerReview() {
  const [sectionRef, sectionInView] = useInView();

  return (
    <section ref={sectionRef} className="relative py-20" id="reviews">
      {/* Background accent glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-accent/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
        
        {/* Section Title */}
        <div className="flex justify-center mb-24">
          <div className="relative px-8 py-3.5 inline-block">
            {/* Bottom-left corner gold bracket */}
            <div className="absolute bottom-0 left-0 w-12 h-6 border-l-2 border-b-2 border-gold rounded-bl-xl pointer-events-none" />
            
            {/* Top-right corner gold bracket */}
            <div className="absolute top-0 right-0 w-12 h-6 border-r-2 border-t-2 border-gold rounded-tr-xl pointer-events-none" />
            
            {/* Heading Text */}
            <h2 className="font-sans font-bold text-3xl md:text-[38px] text-text-primary tracking-wide text-center leading-none">
              Customer Review
            </h2>
          </div>
        </div>

        {/* 3 Columns Grid of Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {REVIEWS.map((review, index) => {
            const hasHalfStar = review.rating % 1 !== 0;
            const fullStars = Math.floor(review.rating);

            return (
              <div
                key={review.id}
                className={`relative p-8 pt-14 pb-8 min-h-[300px] backdrop-blur-xl flex flex-col group transition-all duration-700 hover:-translate-y-1
                  ${sectionInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
                style={{ transitionDelay: `${index * 200}ms` }}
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

                {/* Card Content Wrapper */}
                <div className="relative z-10 flex flex-col h-full flex-1">
                  {/* Reviewer Header */}
                  <div className="flex items-center gap-4 mb-6">
                    {/* Internal card small avatar */}
                    <img
                      src={review.avatar}
                      alt={review.name}
                      className="w-14 h-14 rounded-full object-cover border-2 border-white/20 shadow-inner"
                    />
                    <div>
                      <h3 className="font-sans text-xl md:text-2xl font-bold text-white tracking-wide leading-tight">
                        {review.name}
                      </h3>
                      <div className="flex gap-0.5 mt-1.5">
                        {Array.from({ length: 5 }, (_, i) => {
                          if (i < fullStars) {
                            return (
                              <FiStar
                                key={i}
                                size={14}
                                className="text-gold fill-gold"
                              />
                            );
                          } else if (i === fullStars && hasHalfStar) {
                            return (
                              <div key={i} className="relative">
                                <FiStar size={14} className="text-white/20" />
                                <div className="absolute top-0 left-0 overflow-hidden w-1/2">
                                  <FiStar size={14} className="text-gold fill-gold" />
                                </div>
                              </div>
                            );
                          } else {
                            return (
                              <FiStar
                                key={i}
                                size={14}
                                className="text-white/20"
                              />
                            );
                          }
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Review Text */}
                  <p className="text-sm md:text-[15px] text-white/60 leading-relaxed font-normal flex-1">
                    {review.text}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
