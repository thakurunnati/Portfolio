import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Expertise from './components/Expertise';
import Portfolio from './components/Portfolio';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen selection:bg-primary selection:text-on-primary">
      <Navbar />
      <main>
        <Hero />
        <Expertise />
        <Portfolio />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}


