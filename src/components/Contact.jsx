import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MessageCircle, Send } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, email, message } = formData;
    
    if (!name.trim() || !email.trim() || !message.trim()) {
      alert('Please fill in all fields before sending.');
      return;
    }
    
    const text = `Hi, my name is ${name}. My email is ${email}. Message: ${message}`;
    const encodedText = encodeURIComponent(text);
    const whatsappUrl = `https://wa.me/919876543210?text=${encodedText}`;
    
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section id="contact" className="py-24 bg-secondary-dark relative">
      <div className="absolute top-0 right-0 w-1/3 h-[400px] bg-primary/5 blur-[150px] rounded-full pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        
        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-primary-gold font-accent text-3xl mb-4">Get in Touch</p>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-10 leading-tight">
            We'd Love to Hear <br/>
            <span className="text-primary">From You</span>
          </h2>
          
          <div className="space-y-8">
            <div className="group flex items-center gap-6 cursor-pointer">
              <div className="w-16 h-16 rounded-2xl bg-secondary flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-black transition-all duration-300 shadow-xl border border-white/5">
                <Phone size={28} />
              </div>
              <div>
                <p className="text-sm text-gray-500 uppercase tracking-widest font-semibold mb-1">Phone</p>
                <p className="text-white text-2xl font-display group-hover:text-primary transition-colors">+91 98765 43210</p>
              </div>
            </div>

            <div className="group flex items-center gap-6 cursor-pointer">
              <div className="w-16 h-16 rounded-2xl bg-[#25D366]/10 flex items-center justify-center text-[#25D366] group-hover:bg-[#25D366] group-hover:text-black transition-all duration-300 shadow-xl border border-white/5">
                <MessageCircle size={30} />
              </div>
              <div>
                <p className="text-sm text-gray-500 uppercase tracking-widest font-semibold mb-1">WhatsApp</p>
                <p className="text-white text-2xl font-display group-hover:text-[#25D366] transition-colors">+91 98765 43210</p>
              </div>
            </div>

            <div className="group flex items-center gap-6 cursor-pointer">
              <div className="w-16 h-16 rounded-2xl bg-secondary flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-black transition-all duration-300 shadow-xl border border-white/5">
                <Mail size={28} />
              </div>
              <div>
                <p className="text-sm text-gray-500 uppercase tracking-widest font-semibold mb-1">Email</p>
                <p className="text-white text-xl font-display group-hover:text-primary transition-colors">hello@kakashaveli.com</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Form */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="glass border border-primary/20 p-8 md:p-12 rounded-[2.5rem] shadow-2xl relative group"
        >
          <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none rounded-[2.5rem]" />
          
          <h3 className="text-3xl font-display font-bold text-white mb-8">Send a Message</h3>
          
          <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
            <div className="space-y-2">
              <label htmlFor="name" className="text-sm font-medium text-gray-400 pl-2">Your Name</label>
              <input 
                type="text" 
                id="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full bg-secondary-dark/50 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all placeholder:text-gray-600"
                placeholder="John Doe"
              />
            </div>
            
            <div className="space-y-2">
              <label htmlFor="email" className="text-sm font-medium text-gray-400 pl-2">Email Address</label>
              <input 
                type="email" 
                id="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full bg-secondary-dark/50 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all placeholder:text-gray-600"
                placeholder="john@example.com"
              />
            </div>
            
            <div className="space-y-2">
              <label htmlFor="message" className="text-sm font-medium text-gray-400 pl-2">Your Message</label>
              <textarea 
                id="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows="4"
                className="w-full bg-secondary-dark/50 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all placeholder:text-gray-600 resize-none"
                placeholder="How can we help you?"
              ></textarea>
            </div>
            
            <button 
              type="submit"
              className="w-full btn-primary py-4 text-lg mt-4 flex justify-center items-center gap-3 group/btn"
            >
              Send Message
              <Send size={20} className="group-hover/btn:translate-x-1 transition-transform" />
            </button>
          </form>
        </motion.div>

      </div>
    </section>
  );
};

export default Contact;
