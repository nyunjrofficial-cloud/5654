import React from 'react';
import { ArrowLeft, ArrowRight, ArrowRight as ArrowLink } from 'lucide-react';
import { Product } from '../types';

const products: Product[] = [
  {
    id: 1,
    name: "Lykke",
    price: 320,
    discountPrice: 280,
    badge: "54% OFF",
    image: "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?q=80&w=1000&auto=format&fit=crop"
  },
  {
    id: 2,
    name: "Holt",
    price: 320,
    image: "https://images.unsplash.com/photo-1519947486511-463994030cfe?q=80&w=1000&auto=format&fit=crop"
  },
  {
    id: 3,
    name: "Kapp",
    price: 280,
    image: "https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?q=80&w=1000&auto=format&fit=crop"
  },
  {
    id: 4,
    name: "Sol",
    price: 320,
    image: "https://images.unsplash.com/photo-1592078615290-033ee584e267?q=80&w=1000&auto=format&fit=crop"
  },
];

const ProductGrid: React.FC = () => {
  return (
    <section className="py-20 md:py-28 bg-white px-4 md:px-8">
      <div className="max-w-[1400px] mx-auto mb-12 flex flex-col items-center">
        <h3 className="text-2xl font-medium text-gray-500 mb-2">Our Favorites</h3>
      </div>

      <div className="relative max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <div key={product.id} className="group relative bg-[#f4f4f5] rounded-3xl p-6 aspect-[4/5] flex flex-col justify-between overflow-hidden transition-all hover:shadow-md">
              
              {/* Header: Name and optional badge */}
              <div className="flex justify-between items-start z-10">
                <h4 className="font-medium text-lg text-gray-800">{product.name}</h4>
                {product.badge && (
                  <span className="bg-black text-white text-xs px-2 py-1 rounded-full font-medium">
                    {product.badge}
                  </span>
                )}
              </div>

              {/* Image */}
              <div className="absolute inset-0 flex items-center justify-center p-8 transition-transform duration-500 group-hover:scale-105">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-contain mix-blend-multiply" 
                />
              </div>

              {/* Footer: Price and Action */}
              <div className="flex justify-between items-end z-10 mt-auto">
                 <div className="flex flex-col">
                   {product.discountPrice ? (
                     <div className="flex gap-2 items-center">
                        <span className="text-gray-400 line-through text-sm">{product.price.toFixed(2)} €</span>
                        <span className="font-semibold">{product.discountPrice.toFixed(2)} €</span>
                     </div>
                   ) : (
                     <span className="font-semibold">{product.price.toFixed(2)} €</span>
                   )}
                 </div>
                 
                 <button className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center gap-1 text-sm font-medium border-b border-black pb-0.5">
                    View <ArrowLink size={14} />
                 </button>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation Arrows (Decorative for this grid implementation, could hook up to scroll) */}
        <button className="absolute -left-5 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 rounded-full shadow-lg flex items-center justify-center text-gray-600 hover:scale-110 transition-transform max-lg:hidden">
            <ArrowLeft size={18} />
        </button>
        <button className="absolute -right-5 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 rounded-full shadow-lg flex items-center justify-center text-gray-600 hover:scale-110 transition-transform max-lg:hidden">
            <ArrowRight size={18} />
        </button>
      </div>
    </section>
  );
};

export default ProductGrid;