import React from 'react';
import { motion } from 'framer-motion';
import { Facebook, Instagram, Twitter, Navigation } from 'lucide-react';
import { Link } from 'react-scroll';

const Footer = () => {
  return (
    <footer className="bg-black pt-24 pb-12 relative border-t border-white/5 overflow-hidden">
      {/* Decorative Top Line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent w-full opacity-50" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 border-b border-white/10 pb-16">
        
        {/* Brand Info */}
        <div className="col-span-1 md:col-span-2 lg:col-span-1 space-y-6">
          <div className="flex flex-col">
            <h1 className="text-2xl font-bold text-white tracking-tight leading-tight">
              Kaka's <span className="accent-text text-primary-gold text-3xl">Haveli</span>
            </h1>
            <p className="text-xs text-primary-gold uppercase tracking-[0.2em] font-medium">
              Dhaba & Restaurant
            </p>
          </div>
          
          <p className="text-gray-400 font-light leading-relaxed">
            Bringing the authentic taste of Indian dhabas to a premium, comfortable haveli setting. Indulge in culinary perfection.
          </p>
          
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-black hover:bg-primary transition-all duration-300">
              <Facebook size={18} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-black hover:bg-primary transition-all duration-300">
              <Instagram size={18} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-black hover:bg-primary transition-all duration-300">
              <Twitter size={18} />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-xl font-display font-bold text-white mb-6 tracking-wide">Quick Links</h4>
          <ul className="space-y-4">
            {['Home', 'About Us', 'Our Menu', 'Contact Open'].map((link) => (
              <li key={link}>
                <a href="#" className="text-gray-400 hover:text-primary transition-colors hover:translate-x-1 inline-flex transform duration-300 font-medium text-sm tracking-wider">
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Categories */}
        <div>
          <h4 className="text-xl font-display font-bold text-white mb-6 tracking-wide">Categories</h4>
          <ul className="space-y-4">
            {['Dhaba Specials', 'Tandoori Delights', 'Biryani Combo', 'Desserts'].map((item) => (
              <li key={item}>
                <a href="#" className="text-gray-400 hover:text-primary transition-colors hover:translate-x-1 inline-flex transform duration-300 font-medium text-sm tracking-wider">
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h4 className="text-xl font-display font-bold text-white mb-6 tracking-wide">Newsletter</h4>
          <p className="text-gray-400 font-light text-sm mb-6 leading-relaxed">
            Subscribe to get latest updates, offers and more right in your inbox!
          </p>
          <div className="flex items-center group relative w-full">
            <input 
              type="email" 
              placeholder="Your email address"
              className="w-full bg-white/5 border border-white/10 rounded-full py-3 px-6 text-sm text-white focus:outline-none focus:border-primary/50 transition-colors pr-14 group-hover:border-white/20"
            />
            <button className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-primary flex items-center justify-center text-black hover:bg-primary-dark transition-colors shadow-lg">
              <Navigation size={14} className="ml-[-1px]" />
            </button>
          </div>
        </div>
      </div>

      {/* Copyright Bottom */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
        <p className="text-gray-500 text-sm font-medium tracking-wide">
          © {new Date().getFullYear()} Kaka's Haveli Restaurant. All Rights Reserved.
        </p>
        <div className="flex items-center gap-6">
          <a href="#" className="text-gray-500 text-sm hover:text-primary transition-colors">Privacy Policy</a>
          <a href="#" className="text-gray-500 text-sm hover:text-primary transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
