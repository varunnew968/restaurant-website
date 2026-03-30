import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-24 pb-12 overflow-hidden bg-secondary-dark">
      {/* Background elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
        <div className="absolute -top-[20%] -right-[10%] w-[50%] h-[50%] rounded-full bg-primary/10 blur-[120px]" />
        <div className="absolute top-[40%] -left-[10%] w-[40%] h-[40%] rounded-full bg-primary-dark/10 blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* Text Content */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col space-y-6 text-center lg:text-left pt-10 lg:pt-0"
        >
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="inline-flex items-center gap-2 self-center lg:self-start px-4 py-2 rounded-full border border-primary/30 bg-primary/10 backdrop-blur-sm"
          >
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-primary-light text-sm font-medium tracking-wide uppercase">Traditional Taste, Modern Vibe</span>
          </motion.div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold font-display leading-[1.1]">
            Get <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-light via-primary to-primary-gold">Tasty Delights</span><br />
            at Kaka's Haveli!
          </h1>
          
          <p className="text-gray-400 text-lg md:text-xl max-w-xl mx-auto lg:mx-0 font-light leading-relaxed">
            Enjoy authentic dhaba-style food in a cozy family atmosphere. We blend rich spices with premium quality.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center gap-4 pt-4 justify-center lg:justify-start">
            <button className="btn-primary w-full sm:w-auto text-lg py-4 px-10 shadow-primary/20 hover:shadow-primary/40">
              View Menu
            </button>
            <button className="text-white hover:text-primary transition-colors flex items-center gap-3 font-medium px-6 py-4 rounded-full border border-white/10 hover:border-primary/50 bg-white/5 backdrop-blur-sm w-full sm:w-auto justify-center">
              Book a Table
            </button>
          </div>
          
          {/* Stats/Features */}
          <div className="grid grid-cols-3 gap-6 pt-8 border-t border-white/10 mt-8">
            <div className="text-center lg:text-left">
              <h4 className="text-3xl font-display font-bold text-white">15+</h4>
              <p className="text-sm text-gray-500 mt-1 uppercase tracking-wider">Years Exp</p>
            </div>
            <div className="text-center lg:text-left">
              <h4 className="text-3xl font-display font-bold text-white">50+</h4>
              <p className="text-sm text-gray-500 mt-1 uppercase tracking-wider">Dishes</p>
            </div>
            <div className="text-center lg:text-left">
              <h4 className="text-3xl font-display font-bold text-white">4.9</h4>
              <p className="text-sm text-gray-500 mt-1 uppercase tracking-wider">Rating</p>
            </div>
          </div>
        </motion.div>

        {/* Image Content */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9, rotate: -5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, delay: 0.2, type: "spring", stiffness: 50 }}
          className="relative mt-12 lg:mt-0 lg:ml-auto w-full max-w-lg mx-auto"
        >
          {/* Decorative rings */}
          <div className="absolute inset-0 rounded-full border border-primary/20 scale-105 animate-[spin_20s_linear_infinite]" />
          <div className="absolute inset-0 rounded-full border border-dashed border-primary/30 scale-110 animate-[spin_30s_linear_infinite_reverse]" />
          
          <div className="relative z-10 rounded-full p-4 bg-gradient-to-tr from-secondary-dark via-secondary to-secondary-light shadow-2xl shadow-primary/20 aspect-square overflow-hidden border border-white/10 group">
            <motion.img 
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.4 }}
              src="/images/hero.webp" 
              alt="Premium Chicken Biryani" 
              className="w-full h-full object-cover rounded-full"
            />
            {/* Overlay gradient for depth */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
          </div>

          {/* Floating badge */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-6 -left-6 md:-left-12 glass p-4 rounded-2xl flex items-center gap-4 z-20 shadow-xl"
          >
            <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-2xl">
              ⭐
            </div>
            <div>
              <p className="text-white font-bold text-sm">Chef's Special</p>
              <p className="text-xs text-primary-light">Dum Biryani</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
