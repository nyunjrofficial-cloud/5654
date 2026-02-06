import React from 'react';
import TopBanner from './components/TopBanner';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import ProductGrid from './components/ProductGrid';
import Collections from './components/Collections';
import About from './components/About';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <TopBanner />
      <Navbar />
      <main>
        <Hero />
        <Features />
        <ProductGrid />
        <Collections />
        <About />
      </main>
      <Footer />
    </div>
  );
}

export default App;