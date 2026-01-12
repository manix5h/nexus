// src/components/Portfolio.jsx
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaSearchPlus, FaHeart, FaShare, FaFilter } from 'react-icons/fa';

const Portfolio = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedItem, setSelectedItem] = useState(null);

  const portfolioItems = [
    { id: 1, title: 'Fashion Brand', category: 'fashion', likes: 2340, image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=500' },
    { id: 2, title: 'Food Promotion', category: 'food', likes: 1890, image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=500' },
    { id: 3, title: 'Tech Startup', category: 'tech', likes: 3120, image: 'https://images.unsplash.com/photo-1517180102446-f3ece451e9d8?w=500' },
    { id: 4, title: 'Beauty Brand', category: 'beauty', likes: 4450, image: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=500' },
    { id: 5, title: 'Travel Vlog', category: 'travel', likes: 3780, image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=500' },
    { id: 6, title: 'Fitness Coach', category: 'fitness', likes: 2890, image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500' }
  ];

  const categories = [
    { id: 'all', name: 'All Campaigns' },
    { id: 'fashion', name: 'Fashion' },
    { id: 'food', name: 'Food' },
    { id: 'tech', name: 'Technology' },
    { id: 'beauty', name: 'Beauty' },
    { id: 'travel', name: 'Travel' },
    { id: 'fitness', name: 'Fitness' }
  ];

  const filteredItems = selectedCategory === 'all' 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === selectedCategory);

  return (
    <section id="portfolio" className="py-20 bg-gray-50">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Our <span className="text-gradient">Portfolio</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            See how brands transformed their visibility through Instagram page promotions
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category) => (
            <motion.button
              key={category.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-6 py-3 rounded-full font-medium transition-all ${
                selectedCategory === category.id
                  ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              {category.name}
            </motion.button>
          ))}
        </motion.div>

        {/* Portfolio Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ type: 'spring', stiffness: 100 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="group relative overflow-hidden rounded-xl shadow-lg cursor-pointer"
                onClick={() => setSelectedItem(item)}
              >
                <div className="aspect-square overflow-hidden">
                  <motion.img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.5 }}
                  />
                </div>
                
                {/* Overlay */}
                <motion.div
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end"
                >
                  <div className="p-6 text-white w-full">
                    <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                    <div className="flex justify-between items-center">
                      <span className="text-sm capitalize bg-white/20 px-2 py-1 rounded-full">
                        {item.category}
                      </span>
                      <div className="flex items-center space-x-3">
                        <span className="flex items-center space-x-1">
                          <FaHeart className="text-pink-400" />
                          <span className="text-sm">{item.likes}</span>
                        </span>
                        <FaSearchPlus className="text-xl" />
                      </div>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Modal */}
        <AnimatePresence>
          {selectedItem && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
              onClick={() => setSelectedItem(null)}
            >
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-auto"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="grid md:grid-cols-2 gap-6 p-6">
                  <motion.img
                    src={selectedItem.image}
                    alt={selectedItem.title}
                    className="w-full h-full object-cover rounded-lg"
                    initial={{ scale: 0.9 }}
                    animate={{ scale: 1 }}
                  />
                  <div className="space-y-4">
                    <h2 className="text-3xl font-bold">{selectedItem.title}</h2>
                    <p className="text-gray-600">High-impact logo promotion campaign in {selectedItem.category} niche</p>
                    
                    <div className="flex items-center space-x-4 py-4 border-y">
                      <div className="text-center">
                        <div className="flex items-center space-x-1 text-pink-500">
                          <FaHeart />
                          <span className="font-bold">{selectedItem.likes}</span>
                        </div>
                        <p className="text-sm text-gray-600">Total Likes</p>
                      </div>
                      <div className="text-center">
                        <FaInstagram className="text-2xl text-primary mx-auto mb-1" />
                        <p className="text-sm text-gray-600">Instagram Ready</p>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <button className="btn-primary w-full">View Campaign Details</button>
                      <button className="btn-secondary w-full">Download Media Kit</button>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Portfolio;