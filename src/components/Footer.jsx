// src/components/Footer.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { FaInstagram, FaFacebook, FaTwitter, FaLinkedin, FaHeart, FaEnvelope } from 'react-icons/fa';
import logo from "../assets/logo.png";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    services: [
      'Reel Promotion', 'Story Ads', 'Feed Posts', 'Campaign Management', 'Analytics'
    ],
    pages: [
      'Fashion & Beauty', 'Food & Cooking', 'Technology', 'Travel', 'Fitness'
    ],
    company: [
      'About Us', 'How it Works', 'Success Stories', 'Pricing', 'Blog'
    ],
    support: [
      'FAQ', 'Contact Us', 'Terms of Service', 'Privacy Policy', 'Refund Policy'
    ]
  };

  return (
    <footer className="bg-gradient-to-br from-gray-900 to-black text-white">
      <div className="container-custom py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Brand Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring' }}
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center space-x-2 mb-4"
            >
               <img src={logo} alt="" className='h-16 w-16 mt-4' />
                          <span >
                            Nexus <span className='text-pink-600'>
                              Pvt
                            </span>
                          </span>
            </motion.div>
            <p className="text-gray-400 mb-4">
              India's #1 platform for Instagram logo promotion. Connect with 500+ verified pages.
            </p>
            <div className="flex space-x-3">
              {[
                { icon: <FaInstagram />, href: 'https://instagram.com/logopromo' },
                { icon: <FaFacebook />, href: '#' },
                { icon: <FaTwitter />, href: '#' },
                { icon: <FaLinkedin />, href: '#' }
              ].map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors"
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links], index) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index, type: 'spring' }}
            >
              <h4 className="text-lg font-semibold mb-4 capitalize">
                {category}
              </h4>
              <ul className="space-y-2">
                {links.map((link, linkIndex) => (
                  <motion.li
                    key={linkIndex}
                    whileHover={{ x: 5, color: '#ec4899' }}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    <a href="#" className="text-sm">{link}</a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Newsletter */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ type: 'spring' }}
          className="bg-white/10 backdrop-blur-sm rounded-xl p-6 mb-8"
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div>
              <h3 className="text-xl font-bold mb-2">Stay Updated</h3>
              <p className="text-gray-300">Get the latest trends in Instagram marketing</p>
            </div>
            <div className="flex w-full md:w-auto">
              <motion.input
                whileFocus={{ scale: 1.05 }}
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-l-lg text-gray-900"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-primary px-6 py-3 rounded-r-lg font-semibold"
              >
                <FaEnvelope />
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="border-t border-white/10 pt-8"
        >
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm flex items-center space-x-1">
              <span>© {currentYear} Nexus Pvt</span>
              <FaHeart className="text-red-500" />
              <span>in India</span>
            </p>
            <div className="flex space-x-6 text-sm">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">Privacy</a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">Terms</a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">Sitemap</a>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;