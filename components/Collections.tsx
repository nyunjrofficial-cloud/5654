import React from 'react';

const Collections: React.FC = () => {
  return (
    <section className="py-12 px-4 md:px-8 bg-white" id="collections">
      <div className="max-w-[1400px] mx-auto">
        <div className="bg-gray-50 py-4 mb-8 text-center rounded-xl">
            <h3 className="text-xl text-gray-600">Collections</h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-auto lg:h-[800px]">
          
          {/* Card 1: Large Vertical (Wood) */}
          <div className="relative group rounded-3xl overflow-hidden h-[500px] lg:h-full">
            <img 
              src="https://images.unsplash.com/photo-1507138451611-31ff79769944?q=80&w=1000&auto=format&fit=crop" 
              alt="Wood Collection" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute bottom-8 left-8 bg-white p-8 rounded-2xl max-w-xs shadow-sm">
              <h3 className="text-3xl font-display font-medium mb-3">Wood</h3>
              <p className="text-gray-500 text-sm mb-4 leading-relaxed">
                Our Wood Collection celebrates the natural beauty of wood.
              </p>
              <button className="text-sm font-semibold border-b border-black pb-1 hover:opacity-70">
                View Collection
              </button>
            </div>
          </div>

          {/* Right Column Grid */}
          <div className="grid grid-rows-2 gap-6 h-[800px] lg:h-full">
            
            {/* Card 2: Top Wide (Dark) */}
            <div className="relative group rounded-3xl overflow-hidden bg-[#111] flex items-center">
               <div className="w-1/2 h-full relative z-10 p-8 md:p-12 flex flex-col justify-center text-white pl-[50%]">
                  <h3 className="text-3xl font-display font-medium mb-4">Dark</h3>
                  <p className="text-gray-400 text-sm mb-6 leading-relaxed max-w-xs">
                    Refined finishes bring an air of sophistication and drama to any room.
                  </p>
                  <button className="text-sm font-semibold border-b border-white pb-1 hover:opacity-70 self-start">
                    View Collection
                  </button>
               </div>
               <div className="absolute inset-0">
                 <img 
                   src="https://images.unsplash.com/photo-1505693416388-b034680c5006?q=80&w=1000&auto=format&fit=crop" 
                   alt="Dark Collection" 
                   className="w-full h-full object-cover opacity-60 transition-transform duration-700 group-hover:scale-105"
                 />
               </div>
            </div>

            {/* Bottom Row Split */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 h-full">
              {/* Card 3: Modern (Text overlay) */}
              <div className="bg-[#0a0a0a] rounded-3xl p-8 flex flex-col justify-end text-white group relative overflow-hidden">
                <div className="relative z-10">
                  <h3 className="text-2xl font-display font-medium mb-4">Modern</h3>
                  <p className="text-gray-400 text-sm mb-6 leading-relaxed">
                    The Modern Collection brings together graceful lines and luxurious finishes.
                  </p>
                  <button className="text-sm font-semibold border-b border-white pb-1 hover:opacity-70">
                    View Collection
                  </button>
                </div>
              </div>

              {/* Card 4: Image Only */}
              <div className="relative rounded-3xl overflow-hidden group">
                <img 
                  src="https://images.unsplash.com/photo-1604578762246-41134e37f9cc?q=80&w=1000&auto=format&fit=crop" 
                  alt="Chair Detail" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Collections;