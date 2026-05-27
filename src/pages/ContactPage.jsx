import React, { useState } from 'react';
import { Mail, Phone, Clock, MapPin, MessageCircle, Send, Check } from 'lucide-react';

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name.trim() && formData.message.trim()) {
      setSubmitted(true);
      setTimeout(() => {
        // Pre-fill a WhatsApp message with the contact form info
        const text = `Hi Nila Soru, this is ${formData.name} (${formData.email || 'No email'}). Message: ${formData.message}`;
        window.open(`https://wa.me/918610491853?text=${encodeURIComponent(text)}`);
        setFormData({ name: '', email: '', message: '' });
        setSubmitted(false);
      }, 1200);
    }
  };

  return (
    <section className="py-20 bg-white min-h-[85vh] flex items-center">
      <div className="container mx-auto px-4">
        <div className="grid gap-16 lg:grid-cols-12 items-stretch max-w-6xl mx-auto">
          
          {/* Contact Details Column */}
          <div className="lg:col-span-5 flex flex-col justify-between py-2">
            <div>
              <span className="inline-flex items-center gap-1.5 px-4 py-2 bg-red-50 text-red-700 border border-red-200 rounded-full text-xs font-black tracking-widest uppercase mb-4 shadow-sm">
                GET IN TOUCH
              </span>
              <h2 className="text-4xl md:text-5xl font-black text-slate-950 mb-6 tracking-tight leading-tight">
                We'd Love To Hear From You
              </h2>
              <p className="text-base text-slate-500 mb-8 leading-relaxed">
                Have questions about our daily menu rotating schedule, custom spice levels, corporate lunches, or catering services? Send us a message on WhatsApp or fill out the form, and we'll reply instantly!
              </p>
            </div>
            
            {/* Info Badges Group */}
            <div className="space-y-6">
              <a
                href="https://wa.me/918610491853"
                className="flex items-center gap-5 p-5 bg-slate-50 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-md hover:bg-white hover:border-red-250 transition-all group"
              >
                <div className="p-3 bg-red-50 text-red-600 rounded-2xl group-hover:scale-110 transition-transform">
                  <MessageCircle className="h-6 w-6 fill-current" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide">WhatsApp Order Line</h3>
                  <p className="text-slate-500 font-semibold text-sm">+91 86104 91853</p>
                </div>
              </a>

              <div className="flex items-center gap-5 p-5 bg-slate-50 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-md hover:bg-white transition-all">
                <div className="p-3 bg-slate-200 text-slate-700 rounded-2xl">
                  <Mail className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide">Email Support</h3>
                  <p className="text-slate-500 font-semibold text-sm">orders@nilasoru.com</p>
                </div>
              </div>

              <div className="flex items-center gap-5 p-5 bg-slate-50 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-md hover:bg-white transition-all">
                <div className="p-3 bg-slate-200 text-slate-700 rounded-2xl">
                  <Clock className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide">Operating Hours</h3>
                  <p className="text-slate-500 font-semibold text-sm">Mon - Sun: 7:00 AM - 10:00 PM</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Interactive Form Column */}
          <div className="lg:col-span-7 rounded-[3rem] bg-slate-50 p-8 md:p-12 shadow-xl border border-slate-200/60 relative overflow-hidden flex flex-col justify-center">
            <div className="absolute top-0 right-0 w-64 h-64 bg-red-500/5 rounded-full blur-3xl pointer-events-none" />
            
            <h3 className="text-2xl font-black text-slate-950 mb-2">Send an Instant Inquiry</h3>
            <p className="text-slate-500 text-sm mb-8">
              Fill in your details below and it will automatically prepare a customized WhatsApp request for you.
            </p>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="form-name" className="block text-slate-700 font-bold text-sm mb-2">
                  Full Name
                </label>
                <input
                  id="form-name"
                  type="text"
                  placeholder="Your Name"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full rounded-2xl border border-slate-200 bg-white px-5 py-4 text-slate-700 text-sm placeholder-slate-400 focus:border-red-500 focus:ring-1 focus:ring-red-500 outline-none transition-all"
                />
              </div>
              
              <div>
                <label htmlFor="form-email" className="block text-slate-700 font-bold text-sm mb-2">
                  Email Address (Optional)
                </label>
                <input
                  id="form-email"
                  type="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full rounded-2xl border border-slate-200 bg-white px-5 py-4 text-slate-700 text-sm placeholder-slate-400 focus:border-red-500 focus:ring-1 focus:ring-red-500 outline-none transition-all"
                />
              </div>

              <div>
                <label htmlFor="form-message" className="block text-slate-700 font-bold text-sm mb-2">
                  Your Message
                </label>
                <textarea
                  id="form-message"
                  placeholder="Tell us what you would like to order or ask about..."
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full rounded-2xl border border-slate-200 bg-white px-5 py-4 text-slate-700 text-sm placeholder-slate-400 focus:border-red-500 focus:ring-1 focus:ring-red-500 outline-none min-h-[120px] transition-all"
                />
              </div>

              <button
                type="submit"
                className="btn btn-primary w-full text-center py-4 rounded-full font-black text-base flex items-center justify-center gap-2 shadow-lg shadow-red-500/10 hover:shadow-red-500/25 active:scale-[0.98] transition-all"
              >
                {submitted ? (
                  <>
                    <Check className="h-5 w-5 animate-pulse" />
                    Opening WhatsApp...
                  </>
                ) : (
                  <>
                    <Send className="h-5 w-5" />
                    Send Message via WhatsApp
                  </>
                )}
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}
