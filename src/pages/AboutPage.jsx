import React from 'react';
import SafeImage from '../components/SafeImage.jsx';
import { ChefHat, Heart, ShieldAlert, Sparkles, ShieldCheck, ClipboardList, CheckCircle2 } from 'lucide-react';

export default function AboutPage() {
  const protocols = [
    {
      title: 'Pesticide-Free Triple-Wash',
      desc: 'All vegetables, herbs, and greens are triple-washed in a natural salt and organic turmeric solution to ensure that any agricultural residues, chemicals, or surface impurities are removed completely before slicing.'
    },
    {
      title: 'RO Purified Water & Sterilization',
      desc: 'We cook exclusively with high-quality RO filtered water. All copper, stainless steel, and clay utensils are thoroughly sterilized with high-temperature boiling steam at the beginning of each day.'
    },
    {
      title: 'Wood-Pressed (Marachekku) Oils',
      desc: 'We strictly ban refined vegetable oils and palm oil from our kitchens. We cook only with premium wood-pressed gingelly, peanut, and coconut oils sourced directly from organic extraction mills in Tamil Nadu.'
    },
    {
      title: 'Zero Preservatives & Fresh Spices',
      desc: 'Absolutely no MSG (Ajinomoto), baking soda, chemical preservatives, or synthetic food colorings are used in our dishes. Our masalas are freshly sun-dried, roasted, and stone-ground in weekly batches.'
    },
    {
      title: 'Sterilized Banana Leaf Packaging',
      desc: 'Every lunch box and meal thali is wrapped inside sterilized, farm-fresh banana leaves. This traditional lining infuses the warm food with health-supporting antioxidants and an authentic, earthy aroma.'
    },
    {
      title: 'Daily Fresh Preparation (No Storing)',
      desc: 'We have zero cold-storage freezers. Ingredients are procured fresh at 5:00 AM every morning. Everything is cooked to order and delivered hot, meaning you receive food cooked minutes prior, not reheated leftovers.'
    }
  ];

  return (
    <div className="bg-slate-50 overflow-hidden">
      
      {/* Page Title Header */}
      <section className="relative bg-gradient-to-br from-red-50 via-white to-orange-50 py-16 md:py-20 border-b border-red-50">
        <div className="absolute inset-0 bg-[radial-gradient(#ef4444_1px,transparent_1px)] [background-size:20px_20px] opacity-10 pointer-events-none" />
        
        <div className="container mx-auto px-4 relative z-10 text-center">
          <span className="inline-flex items-center gap-1.5 px-4 py-2 bg-red-105/85 text-red-750 border border-red-200/80 rounded-full text-xs font-black tracking-widest uppercase mb-4 shadow-sm">
            <Sparkles className="h-4.5 w-4.5 text-red-500 animate-pulse" />
            Our Roots & Journey
          </span>
          <h1 className="text-4xl md:text-5xl font-black text-slate-950 tracking-tight leading-tight max-w-3xl mx-auto">
            The Story Behind <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-orange-500">Nila Soru</span>
          </h1>
          <p className="text-base sm:text-lg text-slate-500 mt-4 max-w-xl mx-auto leading-relaxed">
            Reclaiming the lost flavors, purity, and heartfelt care of authentic grandmothers' cooking for busy modern lives.
          </p>
        </div>
      </section>

      {/* SECTION 1: THE FOUNDER'S JOURNEY */}
      <section className="py-20 bg-white border-b border-slate-100">
        <div className="container mx-auto px-4">
          <div className="grid gap-12 lg:grid-cols-12 items-center max-w-6xl mx-auto">
            
            {/* Story Image */}
            <div className="lg:col-span-6 relative flex justify-center">
              <div className="absolute inset-0 bg-red-500/5 rounded-[3rem] blur-3xl pointer-events-none" />
              <div className="relative w-full max-w-lg">
                <div className="overflow-hidden rounded-[2.5rem] shadow-2xl border-[10px] border-white bg-white rotate-2 hover:rotate-0 transition-transform duration-500">
                  <SafeImage
                    src="https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=1000&q=80"
                    alt="Spices and traditional Tamil kitchen setup"
                    className="w-full aspect-[4/3] object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Story Text */}
            <div className="lg:col-span-6 flex flex-col items-start text-left">
              <span className="px-3.5 py-1.5 bg-red-50 text-red-650 rounded-full text-xs font-black tracking-widest uppercase inline-block mb-3">
                HUMBLE BEGINNINGS
              </span>
              <h2 className="text-3xl font-black text-slate-950 mb-6 tracking-tight leading-tight">
                Born From A Nostalgia For Grandmothers' Village Kitchens
              </h2>
              <div className="space-y-4 text-slate-650 text-sm sm:text-base leading-relaxed">
                <p>
                  Nila Soru was born out of a deep sensory memory. Our founder, raised in the green fields and traditional households of Thanjavur (the historic rice bowl of Tamil Nadu), grew up with the beautiful aroma of boiling raw rice in clay pots, wood-fired hearths, and sun-dried spices ground by hand on stone mortars. Every single meal was treated like a sacred act of care and rejuvenation.
                </p>
                <p>
                  Decades later, moving to Chennai to work in the high-pressure IT corridor, the contrast was devastating. Eating out meant consuming heavy palm oils, toxic baking sodas, synthetic food colors, and cheap white sugars disguised as meals. Indigestion, fatigue, and food-related wellness issues became the norm.
                </p>
                <p>
                  We realized that thousands of busy professionals, elderly citizens living independently, and working parents in Chennai were facing the exact same daily struggle: a complete lack of access to clean, honest, home-cooked food. Nila Soru was created to bridge this gap, taking food back to its roots—healthy, wholesome, and prepared with absolute pure intention.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 2: THE MOTHER-CHEF NETWORK */}
      <section className="py-20 bg-slate-50 border-b border-slate-100">
        <div className="container mx-auto px-4">
          <div className="grid gap-12 lg:grid-cols-12 items-center max-w-6xl mx-auto">
            
            {/* Network Text */}
            <div className="lg:col-span-6 flex flex-col items-start text-left order-2 lg:order-1">
              <span className="px-3.5 py-1.5 bg-red-50 text-red-650 rounded-full text-xs font-black tracking-widest uppercase inline-block mb-3">
                EMPOWERING WOMEN
              </span>
              <h2 className="text-3xl font-black text-slate-950 mb-6 tracking-tight leading-tight">
                Empowering Experienced Homemakers & Local Mother Chefs
              </h2>
              <div className="space-y-4 text-slate-650 text-sm sm:text-base leading-relaxed">
                <p>
                  We made a conscious decision never to operate like a commercial central factory kitchen. When you scale food to assembly-line factories, the warmth of the touch is lost. Instead, Nila Soru built a unique, decentralized model: **The Mother-Chef Network**.
                </p>
                <p>
                  We identify exceptionally skilled local homemakers who have been cooking for their families for 20, 30, or even 40 years. These women possess deep, intuitive knowledge of traditional spices, medicinal herbs, and regional recipes that cannot be taught in culinary schools.
                </p>
                <p>
                  Nila Soru empowers these home cooks by helping them set up highly hygienic, standardized kitchen environments in their homes. We supply them with premium, centrally sourced raw organic ingredients, handle all client logistics, and provide them with a stable, dignified, and highly respected source of independent income. When you order from Nila Soru, you are directly supporting local mothers and sustaining Tamil Nadu's domestic culinary heritage.
                </p>
              </div>
            </div>

            {/* Network Image */}
            <div className="lg:col-span-6 relative flex justify-center order-1 lg:order-2">
              <div className="absolute inset-0 bg-red-500/5 rounded-[3rem] blur-3xl pointer-events-none" />
              <div className="relative w-full max-w-lg">
                <div className="overflow-hidden rounded-[2.5rem] shadow-2xl border-[10px] border-white bg-white -rotate-2 hover:rotate-0 transition-transform duration-500">
                  <SafeImage
                    src="https://images.unsplash.com/photo-1626132647523-66f5bf380027?auto=format&fit=crop&w=1000&q=80"
                    alt="Happy home cooking traditional preparation"
                    className="w-full aspect-[4/3] object-cover"
                  />
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 3: STRICT HYGIENE & PROTOCOLS */}
      <section className="py-20 bg-white border-b border-slate-100">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="px-3.5 py-1.5 bg-red-50 text-red-605 rounded-full text-xs font-black tracking-widest uppercase inline-block mb-3">
              ZERO COMPROMISE HYGIENE
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-950 mb-4 tracking-tight">
              Our 6-Tier Kitchen & Ingredient Protocols
            </h2>
            <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
              We maintain clean, family-approved hygiene standards across all our homes. Our protocol is more detailed and strictly followed than major commercial hotel kitchens.
            </p>
          </div>

          {/* Protocols Grid */}
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
            {protocols.map((p, idx) => (
              <div
                key={idx}
                className="bg-slate-50 p-8 rounded-[2rem] border border-slate-100/80 shadow-sm flex flex-col justify-between hover:shadow-xl hover:bg-white hover:border-red-100 transition-all duration-300"
              >
                <div>
                  <div className="flex items-center justify-center w-12 h-12 bg-red-50 text-red-600 rounded-2xl mb-6 shadow-inner shrink-0">
                    <CheckCircle2 className="h-6 w-6 stroke-[2]" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-950 mb-3">{p.title}</h3>
                  <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
                    {p.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: HEALTH SUMMARY QUOTE BANNER */}
      <section className="py-16 bg-gradient-to-tr from-slate-950 to-slate-900 text-white relative">
        <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none" />
        
        <div className="container mx-auto px-4 text-center max-w-4xl relative z-10">
          <Heart className="h-10 w-10 text-red-500 fill-current mx-auto mb-6 animate-pulse" />
          <h2 className="text-2xl sm:text-3xl font-extrabold italic mb-6 leading-relaxed">
            "Wholesome health is not just about measuring protein count or calories on an app; it is about consuming real food cooked with fresh ingredients, clean cold-pressed oils, and true motherly happiness."
          </h2>
          <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">
            — NILA SORU CULINARY PROMISE
          </p>
        </div>
      </section>

    </div>
  );
}
