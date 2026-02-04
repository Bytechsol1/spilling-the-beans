import React from 'react';
import { MapPin, Phone, Clock, Facebook, Instagram } from 'lucide-react';
import { BUSINESS_INFO } from '../utils/data';

export const Contact: React.FC = () => {
  return (
    <footer id="contact" className="bg-coffee-900 text-stone-300 pt-20 pb-10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          
          {/* Brand Info */}
          <div>
            <h3 className="text-2xl font-bold text-white font-serif mb-6">Spilling the Beans</h3>
            <p className="mb-6 leading-relaxed">
              Anchorage's premier spot for artisan coffee and cozy vibes. 
              Whether you need a morning jolt or an afternoon treat, we're here for you.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-orange-400 transition-colors"><Facebook /></a>
              <a href="#" className="hover:text-orange-400 transition-colors"><Instagram /></a>
            </div>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="text-lg font-bold text-white mb-6 uppercase tracking-wider">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="text-orange-500 shrink-0 mt-1" size={20} />
                <span>{BUSINESS_INFO.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-orange-500 shrink-0" size={20} />
                <a href={`tel:${BUSINESS_INFO.phone.replace(/\D/g,'')}`} className="hover:text-white transition-colors">
                  {BUSINESS_INFO.phone}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="text-orange-500 shrink-0 mt-1" size={20} />
                <div>
                  <p className="text-white">Regular Hours</p>
                  <p>{BUSINESS_INFO.hours}</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Map */}
          <div className="h-64 rounded-xl overflow-hidden bg-stone-800 relative group">
             {/* Map Placeholder using static image for visual appeal as requested */}
            <img 
                src="https://picsum.photos/seed/mapanchorage/800/600" 
                className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity"
                alt="Map Location"
            />
            <div className="absolute inset-0 flex items-center justify-center">
                <a 
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(BUSINESS_INFO.address)}`} 
                    target="_blank" 
                    rel="noreferrer"
                    className="bg-orange-600/90 hover:bg-orange-600 text-white px-6 py-2 rounded-lg font-semibold backdrop-blur-sm transition-all transform group-hover:scale-105"
                >
                    Get Directions
                </a>
            </div>
          </div>
        </div>

        <div className="border-t border-coffee-800 pt-8 text-center text-sm text-stone-500">
          <p>&copy; {new Date().getFullYear()} Spilling the Beans. All rights reserved.</p>
          <p className="mt-2">Located in the heart of {BUSINESS_INFO.neighborhood}.</p>
        </div>
      </div>
    </footer>
  );
};