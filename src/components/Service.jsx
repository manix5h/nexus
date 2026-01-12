// src/components/Services.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { FaInstagram, FaBriefcase, FaChartLine, FaShieldAlt, FaHeadset, FaMobileAlt } from 'react-icons/fa';

const Services = () => {
  const services = [
    {
      icon: <FaInstagram />,
      title: "Reel Promotion",
      description: "Get your logo featured in high-engagement Instagram reels",
      price: "From ₹500/reel",
      features: ["15-60 seconds", "Multiple pages", "Viral potential", "Analytics included"],
      color: "from-pink-500 to-purple-500"
    },
    {
      icon: <FaBriefcase />,
      title: "Story Promotion",
      description: "24-hour Instagram stories with your brand logo",
      price: "From ₹200/story",
      features: ["24-hour duration", "Swipe-up links", "Polls & stickers", "High visibility"],
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: <FaChartLine />,
      title: "Feed Post Promotion",
      description: "Permanent posts with your logo on niche pages",
      price: "From ₹300/post",
      features: ["Permanent post", "Caption mention", "Hashtag strategy", "Engagement boost"],
      color: "from-green-500 to-emerald-500"
    },
    {
      icon: <FaShieldAlt />,
      title: "Verification Badge",
      description: "Get verified badge on promotional content",
      price: "₹2,000/month",
      features: ["Verified posts", "Trust building", "Brand safety", "Authentic promotion"],
      color: "from-yellow-500 to-orange-500"
    },
    {
      icon: <FaHeadset />,
      title: "Campaign Management",
      description: "End-to-end campaign management service",
      price: "₹5,000/campaign",
      features: ["Strategy planning", "Page selection", "Content approval", "Performance tracking"],
      color: "from-red-500 to-pink-500"
    },
    {
      icon: <FaMobileAlt />,
      title: "Custom Solutions",
      description: "Tailored promotional strategies for your brand",
      price: "Custom Quote",
      features: ["Bespoke campaigns", "Multi-page coordination", "Premium pages", "Dedicated support"],
      color: "from-indigo-500 to-purple-500"
    }
  ];

  return (
    <section id="services" className="py-20 bg-white">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <motion.h2
            className="text-4xl md:text-5xl font-bold mb-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
          >
            Our <span className="text-gradient">Services</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-600 max-w-3xl mx-auto"
          >
            Choose the perfect promotion package for your brand
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, type: 'spring' }}
              whileHover={{
                scale: 1.05,
                y: -10,
                boxShadow: '0 20px 40px rgba(0,0,0,0.1)'
              }}
              className="bg-white rounded-xl shadow-lg overflow-hidden"
            >
              {/* Header */}
              <div className={`bg-gradient-to-r ${service.color} p-6 text-white relative overflow-hidden`}>
                <motion.div
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 5, repeat: Infinity, delay: index * 0.5 }}
                  className="absolute -top-4 -right-4 text-6xl opacity-20"
                >
                  {service.icon}
                </motion.div>
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ type: 'spring' }}
                  className="text-4xl mb-4 relative z-10"
                >
                  {service.icon}
                </motion.div>
                <h3 className="text-2xl font-bold relative z-10">{service.title}</h3>
                <p className="text-lg font-semibold relative z-10 mt-2">{service.price}</p>
              </div>

              {/* Content */}
              <div className="p-6">
                <motion.p
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="text-gray-600 mb-6"
                >
                  {service.description}
                </motion.p>

                <ul className="space-y-3 mb-6">
                  {service.features.map((feature, idx) => (
                    <motion.li
                      key={idx}
                      initial={{ x: -20, opacity: 0 }}
                      whileInView={{ x: 0, opacity: 1 }}
                      transition={{ delay: 0.1 * idx }}
                      className="flex items-center space-x-2"
                    >
                      <motion.span
                        whileHover={{ scale: 1.5, rotate: 360 }}
                        className="w-2 h-2 bg-primary rounded-full"
                      />
                      <span className="text-gray-700">{feature}</span>
                    </motion.li>
                  ))}
                </ul>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-gradient-to-r from-primary to-secondary text-white py-3 rounded-lg font-semibold hover:shadow-lg transition-shadow"
                >
                  Get Started
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-center mt-16"
        >
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-block"
          >
            <button className="btn-primary text-xl px-8 py-4">
              Start Your First Campaign
            </button>
          </motion.div>
          <p className="text-gray-600 mt-4">30-day money-back guarantee</p>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;