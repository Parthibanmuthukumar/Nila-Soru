import React from 'react';
import SafeImage from '../components/SafeImage.jsx';
import { Camera, Sparkles } from 'lucide-react';

const galleryPhotos = [
  {
    src: 'https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?auto=format&fit=crop&w=1000&q=80',
    title: 'Traditional Veg Feast Thali',
    desc: 'An authentic multi-course meal served fresh on sterilized banana leaf.'
  },
  {
    src: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=1000&q=80',
    title: 'Hotel-Style Crispy Dosa',
    desc: 'Slow fermented rice-lentil crepe cooked to golden perfection with spiced potato.'
  },
  {
    src: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=1000&q=80',
    title: 'Aromatic Seeraga Samba Biryani',
    desc: 'Traditional Sunday special slow-cooked biryani using wood-pressed oils.'
  },
  {
    src: 'https://images.unsplash.com/photo-1556911220-e15b29be8c2d?auto=format&fit=crop&w=1000&q=80',
    title: 'Handmade Spices Preparation',
    desc: 'Sun-dried coriander, chilies, and cumin seeds prepared by our home chefs.'
  },
  {
    src: 'https://images.unsplash.com/photo-1627308595229-7830a5c91f9f?auto=format&fit=crop&w=1000&q=80',
    title: 'Claypot Tamarind Fish Curry',
    desc: 'Traditional Meen Kozhambu cooked daily to mature its deep, tangy flavors.'
  },
  {
    src: 'https://images.unsplash.com/photo-1626132647523-66f5bf380027?auto=format&fit=crop&w=1000&q=80',
    title: 'Pillow-Soft Idlis & Medu Vada',
    desc: 'Steam-hot breakfast classics served with hand-blended coconut chutneys.'
  }
];

export default function GalleryPage() {
  return (
    <section className="py-20 bg-slate-50">
      <div className="container mx-auto px-4">
        
        {/* Header Block */}
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-1.5 px-4 py-2 bg-red-50 text-red-700 rounded-full text-xs font-black tracking-widest uppercase mb-4 shadow-sm border border-red-200">
            <Camera className="h-4.5 w-4.5 text-red-500 animate-pulse" />
            NILA SORU VISUAL GALLERY
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-slate-950 mb-4 tracking-tight">
            Delicious Moments From Our Kitchen
          </h2>
          <p className="text-base sm:text-lg text-slate-500 leading-relaxed">
            Browse through authentic food photography taken in our home kitchens. No stock models, no synthetic props—just honest, fresh homemade food cooked with love.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {galleryPhotos.map((photo, index) => (
            <div
              key={index}
              className="group overflow-hidden rounded-[2.5rem] bg-white shadow-lg border border-slate-200/60 relative hover:-translate-y-1.5 hover:shadow-2xl transition-all duration-500"
            >
              <div className="h-80 overflow-hidden relative">
                <SafeImage
                  src={photo.src}
                  alt={photo.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                
                {/* Fade-in Hover Details Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8" >
                  <span className="text-red-400 text-xs font-black tracking-widest uppercase mb-1 flex items-center gap-1">
                    <Sparkles className="h-3 w-3 fill-current" />
                    Kitchen Fresh
                  </span>
                  <h3 className="text-white text-xl font-bold mb-1.5">
                    {photo.title}
                  </h3>
                  <p className="text-slate-350 text-xs leading-relaxed font-medium">
                    {photo.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
