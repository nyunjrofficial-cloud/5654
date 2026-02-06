import React from 'react';
import { Truck, Globe, RefreshCcw, ShieldCheck } from 'lucide-react';

const features = [
  { icon: Truck, text: "Free Shipping over 500€" },
  { icon: Globe, text: "Worldwide Shipping" },
  { icon: RefreshCcw, text: "Free Returns" },
  { icon: ShieldCheck, text: "5-Year Warranty" },
];

const Features: React.FC = () => {
  return (
    <section className="bg-[#111] text-white py-12 px-4">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {features.map((feature, idx) => (
          <div key={idx} className="flex items-center justify-center gap-4">
            <feature.icon size={24} strokeWidth={1.5} />
            <span className="font-medium text-sm md:text-base">{feature.text}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Features;