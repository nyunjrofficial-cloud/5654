import React, { useState, useEffect } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

const slides = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1592078615290-033ee584e267?q=80&w=2560&auto=format&fit=crop",
    title: "Crafting Comfort, Inspired by the North",
    subtitle: "Crafted for style and lasting durability, perfect for any space.",
    position: "left"
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1567538096630-e08558e0fcde?q=80&w=2560&auto=format&fit=crop",
    title: "Natural Elegance in Every Detail",
    subtitle: "Crafted from solid oak with a smooth finish, timeless and durable.",
    position: "left"
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1503602642458-232111445840?q=80&w=2560&auto=format&fit=crop",
    title: "Modern Minimalism, Maximum Comfort",
    subtitle: "Simple, sleek, and built for a cozy, stylish lifestyle.",
    position: "left"
  }
];

const Hero: React.FC = () => {
  const [current, setCurrent] = useState(0);

  const nextSlide = () => setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  const prevSlide = () => setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));

  useEffect(() => {
    const timer = setInterval(nextSlide, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative w-full h-[600px] md:h-[750px] overflow-hidden bg-gray-100">
      <div 
        className="flex transition-transform duration-700 ease-in-out h-full"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {slides.map((slide) => (
          <div key={slide.id} className="w-full h-full flex-shrink-0 relative">
            <img 
              src={slide.image} 
              alt={slide.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/10" />
            
            {/* Content Box */}
            <div className={`absolute bottom-12 md:bottom-24 left-6 md:left-12 lg:left-24 max-w-xl bg-white p-8 md:p-12 rounded-3xl shadow-lg transform transition-all duration-700 ${current + 1 === slide.id ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
              <h2 className="text-3xl md:text-5xl font-display font-semibold mb-4 leading-tight text-gray-900">
                {slide.title}
              </h2>
              <p className="text-gray-600 mb-8 text-lg">
                {slide.subtitle}
              </p>
              <button className="border-b border-black pb-1 text-sm font-semibold uppercase tracking-wider hover:text-gray-600 hover:border-gray-600 transition-colors">
                View Product
              </button>
            </div>
            
            {/* Interactive Hotspots (Visual Only for Demo) */}
            <div className="absolute top-1/2 left-1/2 w-8 h-8 bg-white/30 backdrop-blur-sm rounded-full flex items-center justify-center cursor-pointer hover:scale-110 transition-transform">
                <div className="w-3 h-3 bg-white rounded-full"></div>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      <button 
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-transparent hover:bg-white/20 text-white transition-colors"
      >
        <ArrowLeft size={24} />
      </button>
      <button 
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-transparent hover:bg-white/20 text-white transition-colors"
      >
        <ArrowRight size={24} />
      </button>

      {/* Dots */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrent(idx)}
            className={`w-2.5 h-2.5 rounded-full transition-all ${current === idx ? 'bg-white scale-125' : 'bg-white/50'}`}
          />
        ))}
      </div>
    </section>
  );
};

export default Hero;