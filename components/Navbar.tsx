import React, { useState } from 'react';
import { ShoppingCart, Search, Menu, X, ChevronDown } from 'lucide-react';
import { NavItem } from '../types';

const navItems: NavItem[] = [
  { label: 'Shop', href: '#' },
  { label: 'Collections', href: '#', hasDropdown: true },
  { label: 'About', href: '#about', hasDropdown: true },
  { label: 'Blog', href: '#' },
];

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-[1400px] mx-auto px-4 md:px-8 h-16 flex items-center justify-between">
        
        {/* Left: Branding & Desktop Nav */}
        <div className="flex items-center gap-12">
          <a href="#" className="text-2xl font-bold font-display tracking-tight">Fjord</a>
          
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <a 
                key={item.label} 
                href={item.href} 
                className="flex items-center gap-1 text-sm font-medium text-gray-600 hover:text-black transition-colors"
              >
                {item.label}
                {item.hasDropdown && <ChevronDown size={14} className="opacity-50" />}
              </a>
            ))}
          </div>
        </div>

        {/* Right: Icons */}
        <div className="flex items-center gap-6">
          <button className="hidden md:block hover:opacity-70 transition-opacity">
            <Search size={20} />
          </button>
          <button className="flex items-center gap-2 hover:opacity-70 transition-opacity">
            <ShoppingCart size={20} />
            <span className="text-sm font-medium hidden md:block">(0)</span>
          </button>
          
          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-16 left-0 w-full bg-white border-b border-gray-100 p-4 flex flex-col gap-4 shadow-xl">
          {navItems.map((item) => (
            <a 
              key={item.label} 
              href={item.href}
              className="text-lg font-medium py-2 border-b border-gray-50"
              onClick={() => setIsOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;