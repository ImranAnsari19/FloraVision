import ProductCard from '../ui/ProductCard';
import { TOP_SELLING_PLANTS } from '../../lib/constants';

export default function TopSelling() {
  return (
    <section className="relative py-20" id="more">
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[130px] pointer-events-none" />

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
              Our Top Selling Plants
            </h2>
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TOP_SELLING_PLANTS.map((plant, index) => (
            <ProductCard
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
