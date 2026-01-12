// src/components/Testimonials.jsx
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaQuoteLeft,FaUsers, FaStar, FaChevronLeft, FaChevronRight, FaInstagram } from 'react-icons/fa';

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      name: "Rohit Sharma",
      company: "@techguruji",
      role: "Tech Reviewer",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b5bc?w=100",
      content: "This platform changed my life! I was earning ₹50K/month from my tech page. Now I make ₹2L/month just posting brand logos. The system is transparent and payments are instant.",
      rating: 5,
      earnings: "₹2,00,000/month",
      followers: "125K"
    },
    {
      name: "Priya Patel",
      company: "@fashiondiva",
      role: "Fashion Influencer",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100",
      content: "Best platform for Instagram monetization! I get 5-10 campaign offers daily. The dashboard is super easy to use and I can choose brands that match my aesthetic.",
      rating: 5,
      earnings: "₹1,50,000/month",
      followers: "85K"
    },
    {
      name: "Amit Kumar",
      company: "@foodieforlife",
      role: "Food Blogger",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100",
      content: "Amazing experience! The approval process is quick and the support team is very helpful. I've earned ₹8L in just 6 months promoting restaurant logos.",
      rating: 5,
      earnings: "₹1,35,000/month",
      followers: "95K"
    },
    {
      name: "Neha Singh",
      company: "@fitnessfreak",
      role: "Fitness Coach",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100",
      content: "Perfect for fitness pages! Health brands love promoting their logos on my page. The platform takes care of everything - negotiations, payments, quality control.",
      rating: 5,
      earnings: "₹1,80,000/month",
      followers: "110K"
    }
  ];

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-20 bg-gradient-to-br from-purple-600 to-pink-600">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Success <span className="text-yellow-300">Stories</span>
          </h2>
          <p className="text-xl text-white/90 max-w-3xl mx-auto">
            Real creators, real earnings, real growth
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ type: 'spring', stiffness: 50 }}
              className="bg-white rounded-2xl shadow-2xl p-8 md:p-12"
            >
              {/* Header */}
              <div className="flex flex-col md:flex-row items-center md:items-start gap-6 mb-8">
                <motion.img
                  src={testimonials[currentIndex].image}
                  alt={testimonials[currentIndex].name}
                  className="w-20 h-20 rounded-full object-cover"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                />
                <div className="flex-1 text-center md:text-left">
                  <h3 className="text-2xl font-bold text-gray-900">{testimonials[currentIndex].name}</h3>
                  <p className="text-primary font-semibold">{testimonials[currentIndex].company}</p>
                  <p className="text-gray-600">{testimonials[currentIndex].role}</p>
                  <div className="flex items-center justify-center md:justify-start space-x-1 mt-2">
                    {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                      <FaStar key={i} className="text-yellow-400" />
                    ))}
                  </div>
                </div>
                <div className="text-center md:text-right">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.3, type: 'spring' }}
                    className="text-3xl font-bold text-primary mb-1"
                  >
                    {testimonials[currentIndex].earnings}
                  </motion.div>
                  <p className="text-sm text-gray-600">Monthly Earnings</p>
                  <div className="flex items-center justify-center md:justify-end space-x-1 mt-2 text-gray-700">
                    <FaUsers className="text-sm" />
                    <span className="font-semibold">{testimonials[currentIndex].followers}</span>
                  </div>
                </div>
              </div>

              {/* Quote */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="relative mb-8"
              >
                <FaQuoteLeft className="text-3xl text-primary absolute -top-2 -left-2 opacity-30" />
                <p className="text-lg text-gray-700 italic pl-8 leading-relaxed">
                  {testimonials[currentIndex].content}
                </p>
              </motion.div>

              {/* Instagram Preview */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 }}
                className="bg-gradient-to-br from-pink-100 to-purple-100 rounded-lg p-6 text-center"
              >
                <div className="flex items-center justify-center space-x-2 mb-2">
                  <FaInstagram className="text-pink-600" />
                  <span className="font-semibold text-gray-800">Instagram Post Preview</span>
                </div>
                <div className="bg-white rounded-lg p-4 max-w-sm mx-auto">
                  <div className="aspect-square bg-gradient-to-br from-pink-400 to-purple-600 rounded-lg flex items-center justify-center text-white text-4xl font-bold mb-2">
                    LOGO
                  </div>
                  <p className="text-xs text-gray-600">"Proudly promoting @brandname"</p>
                </div>
              </motion.div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex justify-between items-center mt-8">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={prevTestimonial}
              className="bg-white/20 backdrop-blur-sm text-white p-3 rounded-full hover:bg-white/30 transition-colors"
            >
              <FaChevronLeft />
            </motion.button>

            <div className="flex space-x-2">
              {testimonials.map((_, index) => (
                <motion.button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    index === currentIndex ? 'bg-white' : 'bg-white/40'
                  }`}
                  whileHover={{ scale: 1.3 }}
                />
              ))}
            </div>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={nextTestimonial}
              className="bg-white/20 backdrop-blur-sm text-white p-3 rounded-full hover:bg-white/30 transition-colors"
            >
              <FaChevronRight />
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;