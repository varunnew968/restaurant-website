import React from 'react';
import { motion } from 'framer-motion';
import { PhoneCall, UtensilsCrossed } from 'lucide-react';

const CTA = () => {
  return (
    <section className="py-24 relative overflow-hidden bg-secondary-dark">
      {/* Background with parallax effect */}
      <div
        className="absolute inset-0 z-0 opacity-20"
        style={{
          backgroundImage: 'url(/images/bg.webp)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
        }}
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 z-0 bg-gradient-to-r from-black via-black/90 to-black/50" />

      <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="glass border border-primary/20 p-10 md:p-16 rounded-[3rem] shadow-2xl relative overflow-hidden group"
        >
          {/* Animated glow */}
          <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

          <motion.div
            initial={{ y: -20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex justify-center mb-6"
          >
            <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center text-primary border border-primary/30">
              <UtensilsCrossed size={32} />
            </div>
          </motion.div>

          <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">
            Craving Authentic Dhaba Food?
          </h2>
          <p className="text-gray-300 text-lg mb-10 max-w-2xl mx-auto font-light leading-relaxed">
            Experience the rich culinary heritage of India with our secret family recipes, right at home or in our beautiful haveli.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="relative group cursor-pointer"
            >
              {/* Outer Glow */}
              <div className="absolute -inset-1 bg-gradient-to-r from-primary-light via-primary to-primary-gold rounded-full blur opacity-50 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-pulse" />

              <div className="relative flex items-center gap-4 bg-black px-8 py-4 rounded-full">
                <div className="w-12 h-12 bg-primary flex items-center justify-center rounded-full text-black shadow-lg shadow-primary/50">
                  <PhoneCall size={24} className="animate-[ring_2s_infinite]" />
                </div>
                <div className="text-left">
                  <p className="text-xs text-primary-light uppercase tracking-wider font-semibold">Call to Order</p>
                  <p className="text-white font-bold text-2xl font-display tracking-wide">+91 98765 43210</p>
                </div>
              </div>
            </motion.div>

            <button className="text-white hover:text-primary transition-colors font-medium border-b border-primary/50 pb-1 mt-4 sm:mt-0">
              Book a Table Instead
            </button>
          </div>
        </motion.div>
      </div>

      <style jsx global>{`
        @keyframes ring {
          0% { transform: rotate(0); }
          5% { transform: rotate(15deg); }
          10% { transform: rotate(-15deg); }
          15% { transform: rotate(10deg); }
          20% { transform: rotate(-10deg); }
          25% { transform: rotate(5deg); }
          30% { transform: rotate(-5deg); }
          35% { transform: rotate(0); }
          100% { transform: rotate(0); }
        }
      `}</style>
    </section>
  );
};

export default CTA;
