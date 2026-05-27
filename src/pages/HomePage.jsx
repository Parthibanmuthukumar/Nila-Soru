import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import SafeImage from '../components/SafeImage.jsx';
import {
  Utensils,
  ChefHat,
  Truck,
  Heart,
  Star,
  ChevronDown,
  ArrowRight,
  Clock,
  Leaf,
  Sparkles,
  Users,
  MessageCircle,
  HelpCircle
} from 'lucide-react';

export default function HomePage() {
  // FAQ accordion state
  const [activeFaq, setActiveFaq] = useState(null);
  const [showLogo, setShowLogo] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setShowLogo((prev) => !prev);
    }, 3000); // Alternate every 3 seconds
    return () => clearInterval(timer);
  }, []);

  const toggleFaq = (index) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  const testimonials = [
    {
      name: 'Anitha Ramachandran',
      role: 'IT Professional, OMR',
      stars: 5,
      comment: 'Being away from home, finding healthy food was an everyday struggle. Nila Soru has been a blessing! The food is not greasy, has zero baking soda, and tastes exactly like my mother’s cooking. The Sambar is out of this world!'
    },
    {
      name: 'Dr. Vignesh Kumar',
      role: 'Senior Resident, Adyar',
      stars: 5,
      comment: 'I regularly order their South Indian Thali for lunch. The packaging is extremely neat and eco-friendly, lined with fresh banana leaves. It is completely light on the stomach, and I feel energized even after a full meal.'
    },
    {
      name: 'Karthik Subburaj',
      role: 'Business Owner, T-Nagar',
      stars: 5,
      comment: 'We hired Nila Soru for a small family gathering of 40 people. Every guest was praising the authentic flavors of the chicken biryani and fish curry. The team was extremely polite and customized the spice level for the kids.'
    }
  ];

  const faqs = [
    {
      question: 'Which areas do you deliver to in Chennai?',
      answer: 'We currently serve Adyar, Besant Nagar, Thiruvanmiyur, Velachery, T-Nagar, OMR (up to Sholinganallur), and surrounding neighborhoods within a 10km radius of our kitchen. For large catering orders, we deliver all across Chennai.'
    },
    {
      question: 'Do you use MSG, chemical colors, or preservatives?',
      answer: 'Absolutely not! Our strict kitchen protocol ensures 100% natural cooking. We use wood-pressed (marachekku) oils, hand-ground masalas prepared in-house, and premium ingredients. We treat our customers like our own family.'
    },
    {
      question: 'Can I customize the spiciness or oil level of my meal?',
      answer: 'Yes, definitely! Since we prepare our meals in small homemade batches, you can request custom instructions (e.g., "less spicy for kids", "minimal oil", "no mustard seeds") when you click to place your order on WhatsApp.'
    },
    {
      question: 'Do you offer monthly subscription plans or corporate catering?',
      answer: 'Yes! We offer convenient weekly and monthly meal subscription packages for lunch and dinner. We also provide healthy, clean lunch boxes for corporate offices and home-style catering for events up to 100 guests.'
    }
  ];

  return (
    <div className="bg-slate-50 overflow-hidden">
      
      {/* 1. HERO SECTION */}
      <section className="relative bg-gradient-to-br from-red-50 via-white to-orange-50 pt-10 pb-20 md:py-24 border-b border-red-50">
        <div className="absolute inset-0 bg-[radial-gradient(#ef4444_1px,transparent_1px)] [background-size:24px_24px] opacity-10 pointer-events-none" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid gap-12 lg:grid-cols-12 items-center">
            
            {/* Hero Left Content */}
            <div className="lg:col-span-6 flex flex-col items-start text-left">
              <span className="inline-flex items-center gap-1.5 px-4 py-2 bg-red-100/80 backdrop-blur-sm border border-red-200 text-red-700 rounded-full text-xs md:text-sm font-black mb-6 tracking-wide shadow-sm uppercase animate-bounce">
                <Sparkles className="h-4 w-4 fill-current text-red-500 animate-spin" />
                100% Homemade Tamil Nadu Delicacies
              </span>
              
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-slate-950 mb-6 leading-tight tracking-tight">
                Taste the pure warmth of <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-orange-500">
                  real home cooking
                </span>
              </h1>
              
              <p className="text-base sm:text-lg text-slate-600 mb-8 max-w-xl leading-relaxed">
                Nila Soru brings authentic, wood-pressed oil-cooked Tamil home food to your dining table. Prepared daily with hand-ground spices and a mother's touch. Zero preservatives, zero chemicals.
              </p>
              
              {/* Dynamic CTAs */}
              <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto mb-10">
                <a
                  href="https://wa.me/918610491853?text=Hi%20Nila%20Soru%20Kitchen%2C%20I%20want%20to%20order%20the%20Daily%20Special%20meals!"
                  className="btn btn-primary flex items-center justify-center gap-2 shadow-xl shadow-red-500/25 px-8 py-4 rounded-full font-extrabold text-base transform hover:scale-105 active:scale-95 transition-all"
                >
                  <MessageCircle className="h-5 w-5 fill-current" />
                  Order on WhatsApp
                </a>
                <NavLink
                  to="/menu"
                  className="btn btn-secondary flex items-center justify-center gap-2 px-8 py-4 rounded-full font-bold text-base bg-white/50 backdrop-blur-sm hover:bg-red-50 transition-all border-red-200"
                >
                  Explore Today's Menu
                  <ArrowRight className="h-4 w-4" />
                </NavLink>
              </div>
              
              {/* Trust Indicators Grid */}
              <div className="grid grid-cols-3 gap-4 sm:gap-8 border-t border-slate-200 pt-8 w-full max-w-lg">
                <div className="flex flex-col">
                  <span className="text-2xl sm:text-3xl font-black text-red-600">1500+</span>
                  <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Meals Delivered
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="text-2xl sm:text-3xl font-black text-red-600">4.9/5</span>
                  <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider flex items-center gap-1">
                    Customer Rating <Star className="h-3 w-3 fill-current text-amber-500 shrink-0" />
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="text-2xl sm:text-3xl font-black text-red-600">100%</span>
                  <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Preservative-Free
                  </span>
                </div>
              </div>
            </div>
            
            {/* Hero Right Media collage */}
            <div className="lg:col-span-6 relative flex justify-center mt-8 lg:mt-0">
              <div className="absolute inset-0 rounded-[2.5rem] bg-gradient-to-tr from-red-200 to-orange-100 blur-3xl opacity-60 animate-pulse pointer-events-none" />
              
              <div className="relative w-full max-w-lg">
                {/* Main Image Frame with Alternating Image Cross-Fade */}
                <div className="overflow-hidden rounded-[2.5rem] shadow-2xl border-[10px] border-white bg-white rotate-2 hover:rotate-0 transition-transform duration-500 relative aspect-[4/3] w-full">
                  
                  {/* Image 1: Authentic Tamil Feast */}
                  <div className={`absolute inset-0 transition-opacity duration-1000 ${showLogo ? 'opacity-0' : 'opacity-100'}`}>
                    <SafeImage
                      src="https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?auto=format&fit=crop&w=1000&q=80"
                      alt="Authentic Homemade Tamil Lunch Feast"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Image 2: Brand Logo */}
                  <div className={`absolute inset-0 transition-opacity duration-1000 ${showLogo ? 'opacity-100' : 'opacity-0'}`}>
                    <SafeImage
                      src="/assets/logo.png"
                      alt="Nila Soru Brand Logo"
                      className="w-full h-full object-cover"
                    />
                  </div>

                </div>
                
                {/* Float Badge 1 */}
                <div className="absolute -top-6 -left-6 bg-white p-4 rounded-3xl shadow-xl border border-red-50 flex items-center gap-3 animate-bounce duration-1000 pointer-events-none">
                  <div className="p-2.5 bg-red-50 rounded-2xl text-red-600">
                    <ChefHat className="h-6 w-6" />
                  </div>
                  <div>
                    <span className="block text-xs text-slate-500 font-semibold uppercase">Made By</span>
                    <span className="block text-sm font-black text-slate-900">Expert Mothers</span>
                  </div>
                </div>
                
                {/* Float Badge 2 */}
                <div className="absolute -bottom-6 -right-6 bg-slate-900 text-white p-4 rounded-3xl shadow-xl flex items-center gap-3 pointer-events-none">
                  <div className="p-2.5 bg-emerald-500/10 rounded-2xl text-emerald-400">
                    <Leaf className="h-6 w-6 fill-current" />
                  </div>
                  <div>
                    <span className="block text-[10px] text-slate-400 font-semibold uppercase tracking-wider">
                      Healthy & Pure
                    </span>
                    <span className="block text-sm font-bold">No Tasting Powder</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. CULINARY PROMISE / FEATURES SECTION */}
      <section className="py-20 bg-white border-b border-slate-100">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="px-3.5 py-1.5 bg-red-50 text-red-600 rounded-full text-xs font-black tracking-widest uppercase inline-block mb-3">
              Our Cooking Philosophy
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-950 mb-4 tracking-tight">
              Why We Are Different From A Commercial Restaurant
            </h2>
            <p className="text-base text-slate-500 leading-relaxed">
              We started Nila Soru out of a simple desire: to make clean, authentic, daily home meals accessible without compromising on your health.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            
            {/* Feature 1: Pure Ingredients */}
            <div className="group bg-slate-50 rounded-[2rem] p-8 border border-slate-100 hover:border-red-100 hover:bg-white hover:shadow-xl transition-all duration-300">
              <div className="p-4 bg-red-100/70 text-red-600 rounded-2xl w-fit mb-6 group-hover:scale-110 transition-transform">
                <Leaf className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold text-slate-950 mb-3">100% Natural Ingredients</h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                We use pure wood-pressed gingelly, groundnut, and coconut oils. All dry red chillies, coriander, and spices are sun-dried and hand-ground in small weekly batches. Absolutely zero additives, chemical preservatives, or artificial coloring agents.
              </p>
            </div>

            {/* Feature 2: Empowering Home Chefs */}
            <div className="group bg-slate-50 rounded-[2rem] p-8 border border-slate-100 hover:border-red-100 hover:bg-white hover:shadow-xl transition-all duration-300">
              <div className="p-4 bg-orange-100/70 text-orange-600 rounded-2xl w-fit mb-6 group-hover:scale-110 transition-transform">
                <ChefHat className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold text-slate-950 mb-3">Empowering Home Chefs</h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                Nila Soru is cooked by experienced, passionate homemakers who carry generational regional recipes. They cook in small, clean batches with the same focus, hygiene, and love that they bring to their own children's food.
              </p>
            </div>

            {/* Feature 3: Eco-conscious Packaging */}
            <div className="group bg-slate-50 rounded-[2rem] p-8 border border-slate-100 hover:border-red-100 hover:bg-white hover:shadow-xl transition-all duration-300">
              <div className="p-4 bg-emerald-100/70 text-emerald-600 rounded-2xl w-fit mb-6 group-hover:scale-110 transition-transform">
                <Truck className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold text-slate-950 mb-3">Eco & Insulated Delivery</h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                We believe in caring for Mother Nature. Our signature thalis and hot meals are lined with fresh, sterilized banana leaves and packed in compostable, heat-retaining containers, ensuring your food stays warm, aromatic, and eco-friendly.
              </p>
            </div>

          </div>
        </div>
      </section>



      {/* 5. CULINARY STORY SPLIT SCREEN PREVIEW */}
      <section className="py-20 bg-slate-50 border-b border-slate-100">
        <div className="container mx-auto px-4">
          <div className="grid gap-12 lg:grid-cols-12 items-center">
            
            {/* Story Left Image Panel */}
            <div className="lg:col-span-6 relative">
              <div className="absolute inset-0 bg-red-600/10 rounded-[3rem] blur-3xl pointer-events-none" />
              <div className="relative grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="rounded-[2.5rem] overflow-hidden shadow-lg border-4 border-white">
                    <SafeImage
                      src="https://images.unsplash.com/photo-1556911220-e15b29be8c2d?auto=format&fit=crop&w=600&q=80"
                      alt="Mother preparation of spices"
                      className="w-full h-48 object-cover"
                    />
                  </div>
                  <div className="rounded-[2.5rem] overflow-hidden shadow-lg border-4 border-white">
                    <SafeImage
                      src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=600&q=80"
                      alt="Traditional Tamil Cooking clay pots"
                      className="w-full h-64 object-cover"
                    />
                  </div>
                </div>
                <div className="space-y-4 pt-8">
                  <div className="rounded-[2.5rem] overflow-hidden shadow-lg border-4 border-white">
                    <SafeImage
                      src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=600&q=80"
                      alt="Fresh cut herbs and spices"
                      className="w-full h-64 object-cover"
                    />
                  </div>
                  <div className="rounded-[2.5rem] overflow-hidden shadow-lg border-4 border-white">
                    <SafeImage
                      src="https://images.unsplash.com/photo-1473093226795-af9932fe5856?auto=format&fit=crop&w=600&q=80"
                      alt="Plated traditional food"
                      className="w-full h-48 object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
            
            {/* Story Right Text Panel */}
            <div className="lg:col-span-6 flex flex-col items-start text-left">
              <span className="px-3.5 py-1.5 bg-red-50 text-red-600 rounded-full text-xs font-black tracking-widest uppercase inline-block mb-3">
                MEET NILA SORU KITCHEN
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-slate-950 mb-6 tracking-tight leading-tight">
                Our Story: Preserving The Soul Of Traditional Tamil Nadu Recipes
              </h2>
              
              <div className="space-y-4 text-slate-600 text-sm sm:text-base leading-relaxed mb-8">
                <p>
                  Nila Soru was born out of a profound longing for clean, preservative-free home-style food in the fast-paced life of Chennai. Most commercial restaurant food is packed with processed palm oil, coloring chemicals, baking soda, and flavor enhancers that take a toll on our health over time.
                </p>
                <p>
                  We decided to do things differently. We built a system that connects exceptionally skilled home cooks—mothers and grandmothers in our community—with professionals and families looking for wholesome nourishment. Our recipes are passed down through generations, cooked in hygienic home setups.
                </p>
              </div>

              <NavLink
                to="/about"
                className="btn btn-primary flex items-center gap-2 px-8 py-3.5 rounded-full font-bold shadow-lg shadow-red-500/20 hover:shadow-red-500/35 transition-all"
              >
                Learn More About Us
                <ArrowRight className="h-4 w-4" />
              </NavLink>
            </div>

          </div>
        </div>
      </section>

      {/* 6. GUEST TESTIMONIALS SECTION */}
      <section className="py-20 bg-white border-b border-slate-100">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="px-3.5 py-1.5 bg-red-50 text-red-600 rounded-full text-xs font-black tracking-widest uppercase inline-block mb-3">
              TESTIMONIALS
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-950 mb-4 tracking-tight">
              Loved By Families & Professionals
            </h2>
            <p className="text-slate-500 text-sm leading-relaxed">
              Hear from our loving community members in Chennai who have made Nila Soru a core part of their daily life.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {testimonials.map((t, idx) => (
              <div
                key={idx}
                className="bg-slate-50 p-8 rounded-[2.5rem] border border-slate-100 flex flex-col justify-between hover:shadow-xl hover:bg-white transition-all duration-300"
              >
                <div>
                  {/* Rating Stars */}
                  <div className="flex items-center gap-1 text-amber-500 mb-6">
                    {[...Array(t.stars)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current shrink-0" />
                    ))}
                  </div>
                  
                  {/* Comment */}
                  <p className="text-slate-600 text-sm italic leading-relaxed mb-6 relative">
                    <span className="text-5xl text-red-200 font-serif absolute -top-4 -left-3 pointer-events-none select-none">
                      “
                    </span>
                    <span className="relative z-10">{t.comment}</span>
                  </p>
                </div>
                
                {/* Author Info */}
                <div className="flex items-center gap-3 pt-6 border-t border-slate-200/60 mt-2">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-red-500 to-orange-500 text-white font-extrabold flex items-center justify-center text-sm shadow-md">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-950">{t.name}</h4>
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                      {t.role}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FREQUENTLY ASKED QUESTIONS SECTION */}
      <section className="py-20 bg-slate-50 border-b border-slate-100">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="px-3.5 py-1.5 bg-red-50 text-red-600 rounded-full text-xs font-black tracking-widest uppercase inline-block mb-3">
              HAVE QUESTIONS?
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-950 mb-4 tracking-tight">
              Frequently Asked Questions
            </h2>
            <p className="text-slate-500 text-sm leading-relaxed">
              Find answers to the most common queries about our menu, ordering process, delivery zones, and kitchen ethics.
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, idx) => {
              const isExpanded = activeFaq === idx;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-[2rem] border border-slate-100 shadow-sm overflow-hidden transition-all duration-300"
                >
                  <button
                    onClick={() => toggleFaq(idx)}
                    className="w-full px-8 py-6 text-left flex items-center justify-between gap-4 font-bold text-slate-950 hover:text-red-600 transition-colors focus:outline-none"
                  >
                    <span className="text-base sm:text-lg flex items-center gap-2.5">
                      <HelpCircle className="h-5 w-5 text-red-500 shrink-0" />
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 text-slate-400 shrink-0 transition-transform duration-300 ${
                        isExpanded ? 'rotate-180 text-red-600' : ''
                      }`}
                    />
                  </button>
                  
                  <div
                    className={`transition-all duration-300 ease-in-out ${
                      isExpanded ? 'max-h-64 border-t border-slate-100' : 'max-h-0'
                    } overflow-hidden`}
                  >
                    <p className="px-8 py-6 text-sm text-slate-600 leading-relaxed bg-slate-50/50">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. JOIN THE WHATSAPP COMMUNITY VIP BANNER */}
      <section className="py-12 bg-gradient-to-tr from-red-600 to-orange-500 text-white relative">
        <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.15)_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8 max-w-5xl mx-auto text-center lg:text-left">
            <div className="max-w-2xl">
              <span className="inline-block px-3 py-1 bg-white/20 text-white font-extrabold text-[10px] uppercase tracking-widest rounded-full mb-3">
                VIP COMMUNITY
              </span>
              <h2 className="text-3xl font-black mb-3">
                Get Daily Specials & VIP Offers Directly on WhatsApp
              </h2>
              <p className="text-white/80 text-sm md:text-base leading-relaxed">
                Join our private WhatsApp Daily Specials group. We broadcast our customized menu at 8:00 AM every morning with exclusive chef discounts!
              </p>
            </div>
            
            <a
              href="https://wa.me/918610491853?text=Hi%20Nila%20Soru!%20I%20want%20to%20join%20your%20Daily%20Specials%20VIP%20Broadcast%20Group."
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-white flex items-center justify-center gap-2 shadow-2xl px-8 py-4 rounded-full font-black text-base hover:scale-105 active:scale-95 transition-all text-red-600 shrink-0"
            >
              <MessageCircle className="h-5 w-5 fill-current" />
              Join VIP Group Now
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}
