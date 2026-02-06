import React from 'react';

const About: React.FC = () => {
  return (
    <section className="py-16 px-4 md:px-8 bg-white" id="about">
       <div className="bg-gray-50 py-4 mb-8 text-center rounded-xl max-w-[1400px] mx-auto">
            <h3 className="text-xl text-gray-600">About Us</h3>
        </div>

      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
        
        {/* Left Content */}
        <div className="bg-[#f9f9fa] rounded-3xl p-8 md:p-16 flex flex-col justify-between h-full min-h-[400px]">
          <h2 className="text-4xl md:text-5xl font-display font-medium leading-tight mb-8">
            Designing Spaces,<br />
            Inspiring Connection
          </h2>
          
          <div className="max-w-md">
            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              At Hanssen, our mission is to create furniture that brings people together, inspired by the simplicity and warmth of Scandinavian design.
            </p>
            <a href="#" className="inline-block text-black font-semibold border-b border-black pb-1 hover:opacity-70 transition-opacity">
              More About Us
            </a>
          </div>
        </div>

        {/* Right Image */}
        <div className="rounded-3xl overflow-hidden h-[400px] lg:h-[600px]">
          <img 
            src="https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=2560&auto=format&fit=crop" 
            alt="Team collaboration" 
            className="w-full h-full object-cover"
          />
        </div>

      </div>
    </section>
  );
};

export default About;