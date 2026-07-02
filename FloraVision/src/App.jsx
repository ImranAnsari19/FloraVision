import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import TrendyPlants from './components/sections/TrendyPlants';
import CustomerReview from './components/sections/CustomerReview';
import BestO2 from './components/sections/BestO2';
import TopSelling from './components/sections/TopSelling';

function App() {
  return (
    <div className="min-h-screen bg-primary text-white overflow-x-hidden">
      <Navbar />
      <main>
        {/* Shared background image spanning across Hero and Trendy Plants */}
        <div className="relative overflow-hidden">
          <div className="absolute inset-0 z-0 pointer-events-none">
            <img 
              src="/homebg" 
              alt="Forest Background" 
              className="w-full h-full object-cover" 
            />
            {/* Smooth transition to the dark primary background at the bottom of TrendyPlants */}
            <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-primary via-primary/40 to-transparent" />
          </div>
          
          <Hero />
          <TrendyPlants />
        </div>
        
        <TopSelling />
        <CustomerReview />
        <BestO2 />
      </main>
      <Footer />
    </div>
  );
}

export default App;
