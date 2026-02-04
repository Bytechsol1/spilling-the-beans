import React from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Menu } from './components/Menu';
import { Gallery } from './components/Gallery';
import { Reviews } from './components/Reviews';
import { Contact } from './components/Contact';
import { AiBarista } from './components/AiBarista';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-stone-50">
      <Header />
      <main>
        <Hero />
        <Menu />
        <AiBarista />
        <Gallery />
        <Reviews />
      </main>
      <Contact />
    </div>
  );
};

export default App;