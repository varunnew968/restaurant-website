import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Navigation } from 'lucide-react';

const Location = () => {
  return (
    <section className="py-24 bg-black relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-primary-gold font-accent text-3xl mb-4">Find Us</p>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">
            Visit Our <br/>
            <span className="text-primary">Haveli</span>
          </h2>
          
          <div className="glass rounded-3xl p-8 mt-10 border border-primary/20 shadow-2xl relative overflow-hidden group">
            <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            
            <div className="flex gap-6 items-start mb-6">
              <div className="w-14 h-14 rounded-full bg-primary/20 flex-shrink-0 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-black transition-colors duration-300">
                <MapPin size={28} />
              </div>
              <div>
                <h3 className="text-2xl font-bold font-display text-white mb-2 group-hover:text-primary transition-colors">Our Address</h3>
                <p className="text-gray-400 text-lg leading-relaxed">
                  Main Road, Pedagadi<br/>
                  Near the Junction, India<br/>
                  Pin - 530047
                </p>
              </div>
            </div>

            <button className="w-full btn-primary flex justify-center items-center gap-3 py-4 mt-6 text-lg font-semibold tracking-wide">
              <Navigation size={20} />
              Get Directions
            </button>
          </div>
          
          {/* Working Hours */}
          <div className="mt-12 grid grid-cols-2 gap-6 text-gray-400 font-light border-l-4 border-primary pl-6 py-2">
            <div>
              <p className="text-white font-medium mb-1">Mon - Fri</p>
              <p>11:00 AM - 11:30 PM</p>
            </div>
            <div>
              <p className="text-white font-medium mb-1">Sat - Sun</p>
              <p>11:00 AM - 12:00 AM</p>
            </div>
          </div>
        </motion.div>

        {/* Map */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3 }}
          className="relative h-[400px] md:h-[500px] w-full rounded-3xl overflow-hidden shadow-2xl shadow-primary/10 border border-white/10 group"
        >
          {/* Overlay to prevent exact interaction and add style */}
          <div className="absolute inset-0 bg-black/20 pointer-events-none z-10 group-hover:bg-black/0 transition-colors duration-500" />
          
          {/* Embedded Google Map */}
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3800.7410023608127!2d83.1873197!3d17.7097782!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a396b270dc823b1%3A0x6d901f4645228c2e!2sKaka&#39;s%20haveli%20Dhaba%20%26%20family%20restaurant!5e0!3m2!1sen!2sin!4v1714574971253!5m2!1sen!2sin" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen="" 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            className="filter grayscale contrast-[1.2] invert brightness-[0.8] group-hover:filter-none transition-all duration-700 w-full h-full"
            title="Kaka's Haveli Map"
          ></iframe>
          
          {/* Custom Pin Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[60%] w-32 h-32 bg-primary/20 rounded-full blur-2xl pointer-events-none z-20 animate-pulse" />
        </motion.div>

      </div>
    </section>
  );
};

export default Location;
