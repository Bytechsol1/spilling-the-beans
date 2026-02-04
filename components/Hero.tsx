import React from 'react';
import { Clock, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../utils/data';

export const Hero: React.FC = () => {
  return (
    <section id="hero" className="relative h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://picsum.photos/seed/coffeebean12/1920/1080" 
          alt="Coffee Shop Ambience" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60"></div>
      </div>

      <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-7xl font-bold font-serif mb-6 leading-tight">
          Wake Up & <br />
          <span className="text-orange-400">Smell the Coffee</span>
        </h1>
        <p className="text-lg md:text-xl text-stone-200 mb-8 max-w-2xl mx-auto">
          The University Area's favorite spot for artisan espresso, refreshing Italian sodas, and sweet treats.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
          <button 
            onClick={() => document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-3 rounded-full text-lg font-semibold transition-all transform hover:scale-105 shadow-lg"
          >
            View Full Menu
          </button>
          <button 
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-coffee-900 px-8 py-3 rounded-full text-lg font-semibold transition-all"
          >
            Get Directions
          </button>
        </div>

        {/* Quick Info Bar */}
        <div className="inline-flex flex-col md:flex-row gap-6 bg-white/10 backdrop-blur-md p-6 rounded-xl border border-white/20">
          <div className="flex items-center gap-3">
            <Clock className="text-orange-400" />
            <div className="text-left">
              <p className="text-xs text-stone-300 uppercase tracking-wide">Today's Hours</p>
              <p className="font-semibold">{BUSINESS_INFO.todayHours}</p>
            </div>
          </div>
          <div className="hidden md:block w-px bg-white/20"></div>
          <div className="flex items-center gap-3">
            <Phone className="text-orange-400" />
            <div className="text-left">
              <p className="text-xs text-stone-300 uppercase tracking-wide">Call Us</p>
              <p className="font-semibold">{BUSINESS_INFO.phone}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};