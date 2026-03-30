import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Star } from 'lucide-react';

const dishes = [
  {
    id: 1,
    name: 'Chicken Dum Biryani',
    description: 'Aromatic basmati rice slow-cooked with tender chicken and rich spices.',
    price: '₹350',
    image: '/images/biryani.webp',
    rating: '4.9',
  },
  {
    id: 2,
    name: 'Premium Paneer Tikka',
    description: 'Char-grilled cottage cheese cubes marinated in spiced yogurt and fresh herbs.',
    price: '₹280',
    image: '/images/paneertikka.webp',
    rating: '4.8',
  },
  {
    id: 3,
    name: 'Mughlai Butter Chicken',
    description: 'Tender chicken simmered in a creamy, buttery tomato gravy with gold-leaf touch.',
    price: '₹420',
    image: '/images/butterchicken.webp',
    rating: '5.0',
  }
];

const PopularDishes = () => {
  return (
    <section id="menu" className="py-24 bg-black relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl"
          >
            <p className="text-primary-gold font-accent text-2xl mb-2">Our Menu</p>
            <h2 className="text-4xl md:text-5xl font-bold font-display">
              <span className="text-white">Popular </span>
              <span className="text-primary">Dishes</span>
            </h2>
          </motion.div>
          
          <motion.button 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="group flex items-center gap-2 text-white hover:text-primary transition-colors border-b border-primary/30 pb-1"
          >
            See Full Menu
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </motion.button>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {dishes.map((dish, index) => (
            <motion.div
              key={dish.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="glass rounded-3xl p-6 group cursor-pointer hover:border-primary/50 transition-all duration-500 overflow-hidden relative"
            >
              {/* Background Glow Effect */}
              <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

              <div className="relative h-64 w-full rounded-2xl overflow-hidden mb-6">
                <motion.img 
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                  src={dish.image} 
                  alt={dish.name} 
                  className="w-full h-full object-cover rounded-2xl"
                />
                
                {/* Rating Badge */}
                <div className="absolute top-4 right-4 bg-black/80 backdrop-blur-md px-3 py-1 rounded-full flex items-center gap-1 border border-white/10">
                  <Star size={14} className="text-primary-light fill-primary-light" />
                  <span className="text-sm font-bold">{dish.rating}</span>
                </div>
              </div>

              <div className="space-y-3 relative z-10">
                <div className="flex justify-between items-start">
                  <h3 className="text-xl font-bold font-display text-white group-hover:text-primary transition-colors">
                    {dish.name}
                  </h3>
                  <span className="text-primary-gold font-bold text-xl">{dish.price}</span>
                </div>
                <p className="text-gray-400 text-sm leading-relaxed pb-4 border-b border-white/10 group-hover:border-primary/30 transition-colors">
                  {dish.description}
                </p>
                <div className="pt-2 flex justify-between items-center opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                  <span className="text-sm uppercase tracking-wider text-white font-medium hover:text-primary transition-colors">Order Now</span>
                  <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                    +
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PopularDishes;
