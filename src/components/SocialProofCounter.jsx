// src/components/SocialProofCounter.jsx
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaInstagram, FaRocket, FaUsers, FaRupeeSign } from 'react-icons/fa';

const SocialProofCounter = () => {
  const [stats, setStats] = useState([
    { label: 'Active Pages', value: 0, target: 500, suffix: '+', icon: <FaInstagram /> },
    { label: 'Campaigns', value: 0, target: 1200, suffix: '+', icon: <FaRocket /> },
    { label: 'Brands', value: 0, target: 5000, suffix: '+', icon: <FaUsers /> },
    { label: 'Revenue Generated', value: 0, target: 25, prefix: '₹', suffix: 'L+', icon: <FaRupeeSign /> }
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setStats(prevStats =>
        prevStats.map(stat => ({
          ...stat,
          value: Math.min(stat.value + Math.ceil(stat.target / 50), stat.target)
        }))
      );
    }, 100);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-16 bg-gradient-to-r from-primary to-secondary">
      <div className="container-custom">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-3xl md:text-4xl font-bold text-white text-center mb-12"
        >
          Trusted by Creators & Brands
        </motion.h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, type: 'spring' }}
              whileHover={{ scale: 1.05 }}
              className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center"
            >
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
                className="text-3xl text-yellow-300 mb-4"
              >
                {stat.icon}
              </motion.div>
              <motion.span
                className="text-4xl md:text-5xl font-bold text-white"
                key={stat.value}
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 0.3 }}
              >
                {stat.prefix}{stat.value.toLocaleString()}{stat.suffix}
              </motion.span>
              <p className="text-white/80 mt-2">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SocialProofCounter;