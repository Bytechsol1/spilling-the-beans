import React from 'react';
import { MENU_ITEMS } from '../utils/data';
import { MenuCategory, MenuItem } from '../types';
import { Coffee, IceCream, GlassWater } from 'lucide-react';

const MenuSection: React.FC<{ title: string; items: MenuItem[]; icon: React.ReactNode }> = ({ title, items, icon }) => (
  <div className="mb-20 last:mb-0">
    <div className="flex items-center gap-4 mb-8">
      <div className="p-4 bg-orange-100 rounded-full text-orange-700 shadow-sm">
        {icon}
      </div>
      <h3 className="text-3xl md:text-4xl font-bold text-coffee-900 font-serif border-b-2 border-orange-200 pb-2 pr-10">{title}</h3>
    </div>
    
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {items.map((item, index) => (
        <div key={index} className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 border border-stone-100 flex flex-col">
          <div className="relative h-56 overflow-hidden">
            <img 
              src={item.image} 
              alt={item.name} 
              className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60"></div>
            <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end text-white">
              <h4 className="font-bold text-xl font-serif tracking-wide text-shadow">{item.name}</h4>
              <span className="bg-orange-600 text-white px-3 py-1 rounded-full font-bold text-sm shadow-lg">
                {item.price}
              </span>
            </div>
          </div>
          <div className="p-6 flex-grow bg-white">
            <p className="text-stone-600 leading-relaxed italic">
              {item.description}
            </p>
          </div>
          <div className="px-6 pb-6 pt-0">
            <button className="w-full py-2 rounded-lg border border-orange-200 text-orange-600 hover:bg-orange-50 text-sm font-semibold transition-colors">
              Order Now
            </button>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export const Menu: React.FC = () => {
  const coffeeItems = MENU_ITEMS.filter(i => i.category === MenuCategory.COFFEE);
  const altItems = MENU_ITEMS.filter(i => i.category === MenuCategory.ALTERNATIVES);
  const sweetItems = MENU_ITEMS.filter(i => i.category === MenuCategory.SWEETS);

  return (
    <section id="menu" className="py-24 bg-stone-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-20">
          <span className="text-orange-600 font-bold tracking-[0.2em] uppercase text-sm">Freshly Brewed & Sweet Treats</span>
          <h2 className="text-5xl md:text-6xl font-bold text-coffee-900 font-serif mt-3 mb-6">Our Menu</h2>
          <p className="text-stone-600 text-lg max-w-2xl mx-auto leading-relaxed">
            We take pride in every cup and scoop. Explore our selection of artisan coffees, refreshing alternatives, and indulgent desserts.
          </p>
        </div>

        <MenuSection 
          title="Coffee Drinks" 
          items={coffeeItems} 
          icon={<Coffee size={32} />} 
        />
        <MenuSection 
          title="Coffee Alternatives" 
          items={altItems} 
          icon={<GlassWater size={32} />} 
        />
        <MenuSection 
          title="Ice Cream & Yogurt" 
          items={sweetItems} 
          icon={<IceCream size={32} />} 
        />
      </div>
    </section>
  );
};