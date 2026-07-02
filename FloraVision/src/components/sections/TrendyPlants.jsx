import TrendyPlantCard from '../ui/TrendyPlantCard';
import { TRENDY_PLANTS } from '../../lib/constants';

export default function TrendyPlants() {
  return (
    <section className="relative py-20" id="plants">
      {/* Background accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-accent/5 rounded-full blur-[150px] pointer-events-none" />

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
              Our Trendy plants
            </h2>
          </div>
        </div>

        {/* Trendy Cards */}
        <div className="space-y-8">
          {TRENDY_PLANTS.map((plant, index) => (
            <TrendyPlantCard
              key={plant.id}
              {...plant}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
