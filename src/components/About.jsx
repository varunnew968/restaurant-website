import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="py-24 bg-secondary-dark relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* Images Grid */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative grid grid-cols-2 gap-4 h-[400px] md:h-[500px]"
        >
          {/* Main Image */}
          <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-primary/20 bg-secondary col-span-1 row-span-2 group">
            <img 
              src="/images/about1.webp" 
              alt="Restaurant Interior" 
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            />
            {/* Overlay */}
            <div className="absolute inset-0 bg-black/30 group-hover:bg-transparent transition-colors duration-500" />
          </div>

          {/* Secondary Stacked Images */}
          <div className="relative rounded-2xl overflow-hidden shadow-xl shadow-primary/10 bg-secondary group">
            <img 
              src="/images/about2.webp" 
              alt="Signature Dish" 
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            />
          </div>
          <div className="relative rounded-2xl overflow-hidden shadow-xl shadow-primary/10 bg-secondary group">
            <img 
              src="/images/about3.webp" 
              alt="Appetizer" 
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            />
          </div>

          {/* Floating Experience Badge */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-primary/95 backdrop-blur-md rounded-full shadow-2xl flex flex-col items-center justify-center border-4 border-secondary-dark z-20">
            <span className="text-black font-display font-bold text-2xl">15+</span>
            <span className="text-black/80 text-[10px] uppercase font-bold tracking-widest text-center">Years</span>
          </div>
        </motion.div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <p className="text-primary-gold font-accent text-3xl mb-4">Our Story</p>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6 leading-tight">
            A Legacy of <br/>
            <span className="text-primary">Culinary Excellence</span>
          </h2>
          
          <div className="space-y-6 text-gray-400 font-light leading-relaxed mb-10 text-lg">
            <p>
              Welcome to <strong className="text-white">Kaka's Haveli</strong>, where tradition meets modern elegance. Since 2008, we have been serving authentic Dhaba-style delicacies that capture the true essence of Indian street-side flavors, but served in a lush, premium haveli environment.
            </p>
            <p>
              Our secret lies in hand-ground spices, slow-cooking techniques, and a passion for bringing families together over a hearty, flavorful meal. From our signature creamy Butter Chicken to our smoky Dum Biryanis, every dish tells a story of heritage and quality.
            </p>
          </div>

          <div className="flex gap-6 items-center">
            <button className="btn-primary py-3 px-8 text-lg">
              Learn More
            </button>
            <div className="h-px bg-white/20 w-16" />
            <span className="text-white font-display text-xl tracking-wider font-medium">Established 2008</span>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default About;
