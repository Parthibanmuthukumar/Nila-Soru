import React, { useState } from 'react';
import SafeImage from '../components/SafeImage.jsx';
import { MessageCircle, Sparkles, Filter, Heart } from 'lucide-react';

const menuItems = [
  {
    title: 'South Indian Veg Thali',
    price: '₹120',
    category: 'Meals',
    description: 'A traditional Tamil banana-leaf feast with steamed ponni rice, aromatic sambar, rasam, kootu, poriyal, house curd, lemon pickle, crunchy appalam & dessert.',
    image: 'https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?auto=format&fit=crop&w=1000&q=80',
    popular: true
  },
  {
    title: 'Crispy Masala Dosa',
    price: '₹80',
    category: 'Tiffin',
    description: 'Gold-brown, crispy fermented rice crepe stuffed with spiced potato masala, served with hotel-style sambar, fresh coconut chutney & tomato chutney.',
    image: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=1000&q=80',
    popular: true
  },
  {
    title: 'Chicken Biryani (Seeraga Samba)',
    price: '₹140',
    category: 'Meals',
    description: 'Fragrant and traditional Sunday-style chicken biryani made with tiny Seeraga Samba rice, country chicken pieces, ghee, and hand-ground spices.',
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=1000&q=80',
    popular: true
  },
  {
    title: 'Claypot Fish Curry Meal',
    price: '₹130',
    category: 'Coastal Special',
    description: 'Fresh local catch simmered in a tangy raw-tamarind and coconut gravy, cooked traditionally in a claypot. Served with hot steamed rice and poriyal.',
    image: 'https://images.unsplash.com/photo-1627308595229-7830a5c91f9f?auto=format&fit=crop&w=1000&q=80',
    popular: false
  },
  {
    title: 'Idli & Vada Combo',
    price: '₹75',
    category: 'Tiffin',
    description: 'Three pillow-soft steamed rice cakes (idli) paired with a crispy, golden-brown medu vada. Served piping hot with sambar and spicy coconut chutney.',
    image: 'https://images.unsplash.com/photo-1626132647523-66f5bf380027?auto=format&fit=crop&w=1000&q=80',
    popular: false
  },
  {
    title: 'Spicy Nethili Fish Fry',
    price: '₹95',
    category: 'Sides',
    description: 'Crispy, shallow-fried fresh anchovies coated with a rich, house-blended Chettinad masala, ginger-garlic paste, curry leaves, and lemon juice.',
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=1000&q=80',
    popular: false
  }
];

const categories = ['All', 'Meals', 'Tiffin', 'Coastal Special', 'Sides'];

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredItems = activeCategory === 'All' 
    ? menuItems 
    : menuItems.filter(item => item.category === activeCategory);

  return (
    <section className="py-20 bg-slate-50 min-h-screen">
      <div className="container mx-auto px-4">
        
        {/* Page Header */}
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-1 px-4 py-2 bg-red-100/80 text-red-700 rounded-full text-xs font-black tracking-widest uppercase mb-4 shadow-sm border border-red-200">
            <Sparkles className="h-4.5 w-4.5 animate-pulse text-red-500" />
            NILA SORU SIGNATURES
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-slate-950 mb-4 tracking-tight">
            Our Homemade Culinary Menu
          </h2>
          <p className="text-base sm:text-lg text-slate-500 leading-relaxed">
            Every dish is prepared fresh on order, with hand-ground masalas, premium wood-pressed oils, and motherly care. Browse our selections and order directly on WhatsApp.
          </p>
        </div>

        {/* Category Filters Grid/Tab List */}
        <div className="flex flex-wrap justify-center items-center gap-2.5 mb-14 max-w-4xl mx-auto">
          <div className="flex items-center gap-2 px-3 py-2 text-slate-500 font-bold text-sm mr-2 shrink-0">
            <Filter className="h-4.5 w-4.5 text-red-500" />
            <span>Filter By:</span>
          </div>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2.5 rounded-full text-sm font-black transition-all duration-300 transform active:scale-95 ${
                activeCategory === cat
                  ? 'bg-red-600 text-white shadow-lg shadow-red-500/25 scale-105'
                  : 'bg-white text-slate-600 hover:text-red-600 border border-slate-200 shadow-sm'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Menu Items Grid */}
        {filteredItems.length > 0 ? (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {filteredItems.map((item) => (
              <div
                key={item.title}
                className="group flex flex-col justify-between overflow-hidden rounded-[2.5rem] bg-white shadow-lg border border-slate-100 hover:-translate-y-2 hover:shadow-2xl transition-all duration-300 h-full"
              >
                {/* Image & Badges */}
                <div className="relative h-64 overflow-hidden shrink-0">
                  <SafeImage
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  
                  {/* Overlay Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-55" />

                  {/* Popular tag */}
                  {item.popular && (
                    <span className="absolute top-4 left-4 bg-red-600 text-white text-[9px] font-black tracking-widest uppercase px-3 py-1.5 rounded-full shadow-md flex items-center gap-1">
                      <Heart className="h-3 w-3 fill-current text-white" />
                      Chef's Choice
                    </span>
                  )}

                  {/* Category badge */}
                  <span className="absolute top-4 right-4 bg-slate-900/90 text-white font-extrabold text-[9px] tracking-wider uppercase px-3 py-1.5 rounded-full backdrop-blur-sm shadow-sm border border-white/10">
                    {item.category}
                  </span>

                  {/* Price bubble */}
                  <span className="absolute bottom-4 right-4 bg-slate-950/95 border border-white/20 text-white font-black text-lg px-4.5 py-1.5 rounded-2xl shadow-lg">
                    {item.price}
                  </span>
                </div>

                {/* Card Details */}
                <div className="p-8 flex flex-col justify-between flex-grow">
                  <div>
                    <h3 className="text-2xl font-bold text-slate-950 mb-3 group-hover:text-red-600 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-slate-500 text-sm leading-relaxed mb-6">
                      {item.description}
                    </p>
                  </div>

                  <a
                    href={`https://wa.me/918610491853?text=Hi%20Nila%20Soru%2C%20I%20would%20like%20to%20order%20the%20${encodeURIComponent(
                      item.title
                    )}`}
                    className="btn btn-primary w-full text-center py-3.5 font-extrabold rounded-full flex items-center justify-center gap-2 transform active:scale-95 transition-transform shadow-lg shadow-red-500/10 hover:shadow-red-500/25"
                  >
                    <MessageCircle className="h-5 w-5 fill-current" />
                    Order Now via WhatsApp
                  </a>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-white rounded-3xl border border-slate-100 shadow-sm max-w-md mx-auto">
            <p className="text-slate-500 font-bold mb-2">No items found in this category.</p>
            <button
              onClick={() => setActiveCategory('All')}
              className="text-red-600 font-black text-sm hover:underline"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Custom Order Callout */}
        <div className="mt-20 bg-gradient-to-tr from-slate-950 to-slate-900 text-slate-100 rounded-[3rem] p-10 md:p-14 shadow-2xl relative overflow-hidden border border-slate-800">
          <div className="absolute top-0 right-0 w-80 h-80 bg-red-600/10 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 grid gap-8 lg:grid-cols-12 items-center">
            <div className="lg:col-span-8">
              <span className="text-red-500 text-xs font-black uppercase tracking-widest block mb-2">
                HAVE A CUSTOM REQUEST OR BULK EVENT?
              </span>
              <h3 className="text-2xl sm:text-3xl font-black mb-4 text-white">
                Customize Spice Levels, Spice Mixes, or Book Small Party Catering!
              </h3>
              <p className="text-slate-400 text-sm md:text-base leading-relaxed">
                Hosting a pooja, birthday, or corporate office lunch? We cater fresh, warm homemade traditional meals customized for groups of 10 to 100 people. Speak with our founder chef on WhatsApp.
              </p>
            </div>
            <div className="lg:col-span-4 lg:flex lg:justify-end">
              <a
                href="https://wa.me/918610491853?text=Hi%20Nila%20Soru!%20I'd%20like%20to%20discuss%20a%20custom%20catering%20order%20or%20meal%20customization."
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary w-full sm:w-auto text-center py-4 px-8 rounded-full font-black text-base flex items-center justify-center gap-2 transform hover:scale-105 active:scale-95 transition-all shadow-xl shadow-red-500/20"
              >
                <MessageCircle className="h-5 w-5 fill-current" />
                Discuss Custom Catering
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
