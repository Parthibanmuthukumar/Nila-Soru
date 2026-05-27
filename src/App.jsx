import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';
import './App.css';
import HomePage from './pages/HomePage.jsx';
import MenuPage from './pages/MenuPage.jsx';
import AboutPage from './pages/AboutPage.jsx';
import GalleryPage from './pages/GalleryPage.jsx';
import ContactPage from './pages/ContactPage.jsx';
import { Menu, X, Mail, Phone, Clock, MapPin, Send, Check } from 'lucide-react';

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans">
        <Nav />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/menu" element={<MenuPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

function Nav() {
  const [isOpen, setIsOpen] = useState(false);
  const activeClasses = 'text-red-600 font-bold border-b-2 border-red-600 pb-1 relative after:absolute after:bottom-[-18px] after:left-0 after:w-full after:h-[3px] after:bg-red-600 after:rounded-full';
  const normalClasses = 'text-slate-600 hover:text-red-600 font-medium transition-all duration-300 relative py-1 hover:scale-105';

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-xl border-b border-red-100 shadow-md transition-all duration-300">
      <div className="container mx-auto flex items-center justify-between px-4 py-3 md:py-4">
        {/* Brand Logo & Title */}
        <NavLink to="/" className="flex items-center gap-3 group" onClick={closeMenu}>
          <img
            src="/assets/logo.png"
            alt="Nila Soru logo"
            className="h-12 w-12 md:h-14 md:w-14 rounded-full object-cover border-2 border-red-500 shadow-md group-hover:rotate-12 transition-transform duration-500"
          />
          <div>
            <h1 className="text-xl md:text-2xl font-black tracking-tight text-slate-950 group-hover:text-red-600 transition-colors">
              Nila <span className="text-red-600">Soru</span>
            </h1>
            <p className="text-[10px] md:text-xs font-semibold text-slate-500 tracking-wider uppercase">
              Homemade Tamil Kitchen
            </p>
          </div>
        </NavLink>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center gap-8 text-sm">
          <NavLink to="/" className={({ isActive }) => (isActive ? activeClasses : normalClasses)}>
            Home
          </NavLink>
          <NavLink to="/menu" className={({ isActive }) => (isActive ? activeClasses : normalClasses)}>
            Menu
          </NavLink>
          <NavLink to="/about" className={({ isActive }) => (isActive ? activeClasses : normalClasses)}>
            About Us
          </NavLink>
          <NavLink to="/gallery" className={({ isActive }) => (isActive ? activeClasses : normalClasses)}>
            Gallery
          </NavLink>
          <NavLink to="/contact" className={({ isActive }) => (isActive ? activeClasses : normalClasses)}>
            Contact
          </NavLink>
        </div>

        {/* Desktop Order Button */}
        <div className="hidden md:block">
          <a
            href="https://wa.me/918610491853?text=Hi%20Nila%20Soru%20Kitchen%2C%20I%20would%20like%20to%20place%20an%20order"
            className="btn btn-primary shadow-lg shadow-red-500/20 hover:shadow-red-500/35 transform hover:-translate-y-0.5 transition-all duration-300 font-bold px-6 py-2.5 rounded-full"
          >
            Order Now
          </a>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          onClick={toggleMenu}
          className="md:hidden p-2 rounded-xl text-slate-700 hover:text-red-600 hover:bg-slate-100 transition-colors focus:outline-none"
          aria-label="Toggle menu"
        >
          {isOpen ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
        </button>
      </div>

      {/* Mobile Drawer Overlay & Menu */}
      {isOpen && (
        <>
          {/* Backdrop */}
          <div
            className="md:hidden fixed inset-0 z-[100] bg-slate-950/60 backdrop-blur-sm animate-fade-in-backdrop"
            onClick={closeMenu}
          />
          {/* Drawer Container */}
          <div
            className="md:hidden fixed top-0 right-0 h-full w-[300px] max-w-[85vw] bg-white z-[110] shadow-2xl px-6 py-8 flex flex-col justify-between animate-slide-in-right"
          >
            <div>
              {/* Drawer Header */}
              <div className="flex items-center justify-between pb-6 border-b border-slate-100 mb-8">
                <div className="flex items-center gap-2.5">
                  <img
                    src="/assets/logo.png"
                    alt="Nila Soru logo"
                    className="h-10 w-10 rounded-full object-cover border border-red-500 shadow-sm"
                  />
                  <div>
                    <h3 className="text-lg font-black text-slate-950">Nila <span className="text-red-650">Soru</span></h3>
                    <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Tamil Kitchen</p>
                  </div>
                </div>
                <button
                  onClick={closeMenu}
                  className="p-1.5 rounded-xl hover:bg-slate-100 text-slate-500 hover:text-red-600 transition-colors focus:outline-none"
                  aria-label="Close menu"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>

              {/* Navigation Links */}
              <div className="flex flex-col gap-4 text-base font-bold">
                <NavLink
                  to="/"
                  className={({ isActive }) =>
                    `pb-2.5 border-b border-slate-50 flex items-center justify-between ${
                      isActive ? 'text-red-600' : 'text-slate-700 hover:text-red-500'
                    } transition-colors`
                  }
                  onClick={closeMenu}
                >
                  <span>Home</span>
                  <span className="text-xs text-slate-350 font-normal">→</span>
                </NavLink>
                <NavLink
                  to="/menu"
                  className={({ isActive }) =>
                    `pb-2.5 border-b border-slate-50 flex items-center justify-between ${
                      isActive ? 'text-red-600' : 'text-slate-700 hover:text-red-500'
                    } transition-colors`
                  }
                  onClick={closeMenu}
                >
                  <span>Menu</span>
                  <span className="text-xs text-slate-350 font-normal">→</span>
                </NavLink>
                <NavLink
                  to="/about"
                  className={({ isActive }) =>
                    `pb-2.5 border-b border-slate-50 flex items-center justify-between ${
                      isActive ? 'text-red-600' : 'text-slate-700 hover:text-red-500'
                    } transition-colors`
                  }
                  onClick={closeMenu}
                >
                  <span>About Us</span>
                  <span className="text-xs text-slate-350 font-normal">→</span>
                </NavLink>
                <NavLink
                  to="/gallery"
                  className={({ isActive }) =>
                    `pb-2.5 border-b border-slate-50 flex items-center justify-between ${
                      isActive ? 'text-red-600' : 'text-slate-700 hover:text-red-500'
                    } transition-colors`
                  }
                  onClick={closeMenu}
                >
                  <span>Gallery</span>
                  <span className="text-xs text-slate-350 font-normal">→</span>
                </NavLink>
                <NavLink
                  to="/contact"
                  className={({ isActive }) =>
                    `pb-2.5 border-b border-slate-50 flex items-center justify-between ${
                      isActive ? 'text-red-600' : 'text-slate-700 hover:text-red-500'
                    } transition-colors`
                  }
                  onClick={closeMenu}
                >
                  <span>Contact</span>
                  <span className="text-xs text-slate-350 font-normal">→</span>
                </NavLink>
              </div>
            </div>

            {/* Bottom Button */}
            <div className="flex flex-col gap-4">
              <a
                href="https://wa.me/918610491853?text=Hi%20Nila%20Soru%20Kitchen%2C%20I%20would%20like%20to%20place%20an%20order"
                className="btn btn-primary text-center py-4 rounded-full font-black shadow-lg shadow-red-500/20 text-sm"
                onClick={closeMenu}
              >
                Order on WhatsApp
              </a>
              <p className="text-[10px] text-slate-450 font-bold text-center uppercase tracking-wider">
                100% Homemade Kitchen
              </p>
            </div>
          </div>
        </>
      )}
    </nav>
  );
}

function Footer() {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (phoneNumber.trim().length >= 10) {
      setSubscribed(true);
      setTimeout(() => {
        // Open WhatsApp with subscribe message
        window.open(
          `https://wa.me/918610491853?text=Hi%20Nila%20Soru%2C%20I'd%20like%20to%20subscribe%20my%20number%20(${phoneNumber})%20for%20daily%20specials%20updates!`
        );
        setPhoneNumber('');
        setSubscribed(false);
      }, 1500);
    }
  };

  return (
    <footer className="bg-slate-950 text-slate-300 border-t-4 border-red-600 relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-red-600/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-orange-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Main Footer Content */}
      <div className="container mx-auto px-4 pt-16 pb-8 relative z-10">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4 pb-12 border-b border-slate-800">
          
          {/* Column 1: Brand & Socials */}
          <div className="flex flex-col gap-5">
            <NavLink to="/" className="flex items-center gap-3">
              <img
                src="/assets/logo.png"
                alt="Nila Soru logo"
                className="h-12 w-12 rounded-full object-cover border-2 border-red-500 shadow-lg"
              />
              <div>
                <h3 className="text-xl font-black text-white tracking-tight">
                  Nila <span className="text-red-500">Soru</span>
                </h3>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                  Homemade Tamil Kitchen
                </p>
              </div>
            </NavLink>
            <p className="text-slate-400 text-sm leading-relaxed">
              Bringing the rich heritage of Tamil Nadu's authentic home-cooked meals straight to your dining table. Pure ingredients, prepared with mother's love and zero preservatives.
            </p>
            
            {/* Social Media Logos */}
            <div className="flex items-center gap-3.5 mt-2">
              {/* Instagram */}
              <a
                href="https://www.instagram.com/nila_soru_homemade/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 bg-slate-900 rounded-full text-slate-400 hover:text-white hover:bg-gradient-to-tr hover:from-yellow-500 hover:via-pink-500 hover:to-purple-600 hover:scale-110 shadow-md transition-all duration-300"
                aria-label="Instagram"
              >
                <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
              </a>

              {/* Facebook */}
              <a
                href="https://www.facebook.com/nilasoruhomemade"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 bg-slate-900 rounded-full text-slate-400 hover:text-white hover:bg-blue-600 hover:scale-110 shadow-md transition-all duration-300"
                aria-label="Facebook"
              >
                <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                  <path d="M9 8H7v3h2v9h4v-9h3.61L17 8h-3V6.707C14 5.782 14.39 5 15.5 5H18V2h-3.5C10.5 2 9 3.5 9 6.5V8z" />
                </svg>
              </a>

              {/* WhatsApp */}
              <a
                href="https://wa.me/918610491853?text=Hi%20Nila%20Soru%20Kitchen%2C%20I'd%20love%20to%20connect!"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 bg-slate-900 rounded-full text-slate-400 hover:text-white hover:bg-emerald-600 hover:scale-110 shadow-md transition-all duration-300"
                aria-label="WhatsApp"
              >
                <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.517 2.266 2.27 3.51 5.276 3.508 8.482-.006 6.66-5.346 11.998-11.957 11.998-2.005-.001-3.973-.503-5.739-1.45L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.963C16.59 2.017 14.135.991 11.997.991 6.562.991 2.137 5.362 2.133 10.793c-.001 1.67.439 3.3 1.272 4.721l-.992 3.626 3.716-.967zM17.13 14.28c-.282-.14-1.666-.82-1.921-.912-.256-.093-.44-.14-.627.14-.188.28-.728.913-.892 1.099-.164.186-.33.205-.612.065-.282-.14-1.19-.439-2.267-1.4c-.838-.747-1.403-1.67-1.567-1.95-.164-.28-.018-.432.122-.572.127-.126.282-.328.423-.492.14-.164.188-.28.282-.47.094-.187.046-.35-.023-.49-.068-.14-.627-1.509-.858-2.072-.225-.544-.453-.47-.627-.478-.162-.007-.35-.008-.538-.008-.188 0-.493.07-.75.35-.258.28-.986.964-.986 2.35 0 1.385 1.01 2.72 1.15 2.907.14.187 1.987 3.035 4.814 4.25.672.29 1.2.463 1.61.592.678.215 1.295.185 1.783.112.544-.08 1.667-.68 1.9-.1.328-.23.232.544.7.75.164.206.188.35.188.42 0 .07-.023.42-.14.7-.12.28-.47.632-.75.772z" />
                </svg>
              </a>
            </div>
          </div>
          
          {/* Column 2: Quick Links */}
          <div className="flex flex-col gap-5 sm:pl-4 lg:pl-10">
            <h4 className="text-white font-bold text-lg tracking-wide relative after:absolute after:bottom-0 after:left-0 after:w-10 after:h-[2px] after:bg-red-500 pb-2">
              Explore
            </h4>
            <ul className="flex flex-col gap-2.5 text-sm text-slate-400 font-medium">
              <li>
                <NavLink to="/" className="hover:text-white hover:translate-x-1.5 inline-block transition-all duration-300">
                  Home Page
                </NavLink>
              </li>
              <li>
                <NavLink to="/menu" className="hover:text-white hover:translate-x-1.5 inline-block transition-all duration-300">
                  Our Menu
                </NavLink>
              </li>
              <li>
                <NavLink to="/about" className="hover:text-white hover:translate-x-1.5 inline-block transition-all duration-300">
                  About Our Kitchen
                </NavLink>
              </li>
              <li>
                <NavLink to="/gallery" className="hover:text-white hover:translate-x-1.5 inline-block transition-all duration-300">
                  Food Gallery
                </NavLink>
              </li>
              <li>
                <NavLink to="/contact" className="hover:text-white hover:translate-x-1.5 inline-block transition-all duration-300">
                  Contact Us
                </NavLink>
              </li>
            </ul>
          </div>
          
          {/* Column 3: Contact & Working Hours */}
          <div className="flex flex-col gap-5">
            <h4 className="text-white font-bold text-lg tracking-wide relative after:absolute after:bottom-0 after:left-0 after:w-10 after:h-[2px] after:bg-red-500 pb-2">
              Contact & Info
            </h4>
            <div className="flex flex-col gap-3.5 text-sm text-slate-400">
              <a
                href="https://wa.me/918610491853"
                className="flex items-center gap-3 hover:text-white transition-colors group"
              >
                <Phone className="h-5 w-5 text-red-500 group-hover:scale-110 transition-transform" />
                <span>+91 86104 91853</span>
              </a>
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-red-500" />
                <span>orders@nilasoru.com</span>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-red-500 shrink-0 mt-0.5" />
                <span>Adyar, Chennai, Tamil Nadu, 600020</span>
              </div>
              <div className="flex items-start gap-3 pt-1 border-t border-slate-900 mt-1">
                <Clock className="h-5 w-5 text-red-500 shrink-0 mt-0.5" />
                <div>
                  <span className="block text-slate-300 font-semibold">Delivery Hours:</span>
                  <span className="block text-xs">Mon - Sun: 7:00 AM - 10:00 PM</span>
                </div>
              </div>
            </div>
          </div>
          
          {/* Column 4: Newsletter / WhatsApp signup */}
          <div className="flex flex-col gap-5">
            <h4 className="text-white font-bold text-lg tracking-wide relative after:absolute after:bottom-0 after:left-0 after:w-10 after:h-[2px] after:bg-red-500 pb-2">
              Daily Menu Broadcast
            </h4>
            <p className="text-slate-400 text-sm leading-relaxed">
              Want our daily rotating special menu updates on WhatsApp? Enter your number below to subscribe!
            </p>
            <form onSubmit={handleSubscribe} className="relative mt-2">
              <input
                type="tel"
                placeholder="Your WhatsApp No."
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, ''))}
                required
                className="w-full bg-slate-900 border border-slate-800 rounded-full px-5 py-3 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 pr-12 transition-all"
              />
              <button
                type="submit"
                className="absolute right-1.5 top-1.5 bg-red-600 hover:bg-red-700 text-white rounded-full p-2 hover:scale-105 active:scale-95 transition-all duration-300"
                aria-label="Subscribe"
              >
                {subscribed ? <Check className="h-4 w-4" /> : <Send className="h-4 w-4" />}
              </button>
            </form>
            <span className="text-[10px] text-slate-500 font-medium italic">
              *We promise to never spam you. Unsubscribe anytime.
            </span>
          </div>

        </div>
        
        {/* Footer bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-8 text-xs text-slate-500 font-medium">
          <p>© {new Date().getFullYear()} Nila Soru Kitchen. All Rights Reserved.</p>
          <div className="flex items-center gap-6">
            <span className="text-red-500/70">❤ Prepared with motherly care</span>
            <span>100% Preservative Free</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default App;
