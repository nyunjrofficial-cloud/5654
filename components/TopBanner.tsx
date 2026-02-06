import React from 'react';

const TopBanner: React.FC = () => {
  return (
    <div className="bg-black text-white py-2.5 overflow-hidden text-sm font-medium tracking-wide">
      <div className="flex whitespace-nowrap animate-marquee">
        {Array(10).fill("Save 20% on your first order — ").map((text, i) => (
          <span key={i} className="mx-4 opacity-90">{text}</span>
        ))}
      </div>
    </div>
  );
};

export default TopBanner;