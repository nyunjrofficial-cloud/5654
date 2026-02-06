import React from 'react';
import { Twitter, Instagram, Linkedin, Dribbble, ArrowRight } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black text-white pt-16 pb-8 px-4 md:px-8">
      <div className="max-w-[1400px] mx-auto">
        
        {/* Social Bar */}
        <div className="flex flex-wrap gap-4 mb-16 border-b border-gray-800 pb-12">
            {[Twitter, Instagram, Linkedin, Dribbble].map((Icon, idx) => (
                <a key={idx} href="#" className="flex-1 min-w-[150px] bg-[#111] h-16 rounded-xl flex items-center justify-center hover:bg-[#222] transition-colors">
                    <Icon size={20} className="text-gray-400" />
                </a>
            ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">
          
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <h2 className="text-2xl font-bold font-display mb-6">Fjord</h2>
            <p className="text-gray-400 leading-relaxed max-w-sm mb-8">
              Scandinavian furniture, handcrafted to bring warmth and elegance into your home.
            </p>
            <div className="flex flex-col gap-2">
                <a href="#" className="w-fit bg-[#222] px-4 py-2 rounded-lg text-sm flex items-center gap-2 hover:bg-[#333]">
                    More Templates <ArrowRight size={14} />
                </a>
                <span className="text-xs text-gray-500 mt-2">© Made by Pawel Gola</span>
            </div>
          </div>

          {/* Links Columns */}
          <div className="lg:col-span-2">
            <h4 className="font-bold mb-6">Pages</h4>
            <ul className="space-y-4 text-gray-400">
              <li><a href="#" className="hover:text-white">Home</a></li>
              <li><a href="#" className="hover:text-white">About</a></li>
              <li><a href="#" className="hover:text-white">Contact</a></li>
              <li><a href="#" className="hover:text-white">Licensing</a></li>
              <li><a href="#" className="hover:text-white">404</a></li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="font-bold mb-6">Help</h4>
            <ul className="space-y-4 text-gray-400">
              <li><a href="#" className="hover:text-white">FAQ</a></li>
              <li><a href="#" className="hover:text-white">Shipping</a></li>
              <li><a href="#" className="hover:text-white">Terms</a></li>
              <li><a href="#" className="hover:text-white">Privacy</a></li>
            </ul>
          </div>

          {/* Newsletter Column */}
          <div className="lg:col-span-4 bg-[#111] p-8 rounded-3xl">
            <h3 className="text-xl font-display font-medium mb-2">Join our newsletter</h3>
            <h3 className="text-xl font-display font-medium mb-6">and get 20% off your first purchase</h3>
            
            <form className="space-y-4">
               <input 
                 type="email" 
                 placeholder="name@email.com" 
                 className="w-full bg-[#222] border-none rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:ring-1 focus:ring-gray-500 outline-none"
               />
               <button className="w-full bg-white text-black font-semibold rounded-xl py-3 hover:bg-gray-200 transition-colors">
                 Subscribe
               </button>
            </form>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;