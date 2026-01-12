// src/components/marketplace/PageMarketplace.jsx
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaSearch, FaFilter, FaSort, FaStar, FaUsers, FaHeart, 
  FaCheckCircle, FaRupeeSign, FaClock, FaEye, FaShare,
  FaInstagram, FaThumbsUp, FaComment, FaBookmark
} from 'react-icons/fa';

const PageMarketplace = () => {
  const [pages, setPages] = useState([]);
  const [filteredPages, setFilteredPages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('rating');
  const [followerRange, setFollowerRange] = useState('all');
  const [engagementRange, setEngagementRange] = useState('all');
  const [priceRange, setPriceRange] = useState('all');
  const [selectedPage, setSelectedPage] = useState(null);

  // Sample data - Replace with API call
  useEffect(() => {
    const samplePages = [
      {
        id: 1,
        name: "Fashion Forward",
        handle: "@fashionforward",
        profilePic: "https://images.unsplash.com/photo-1494790108755-2616b612b5bc?w=150&h=150&fit=crop&crop=face",
        followerCount: 85000,
        engagementRate: 4.2,
        niche: "Fashion & Beauty",
        location: "Mumbai",
        pricing: { story: 500, post: 1200, reel: 2000 },
        rating: 4.8,
        totalReviews: 127,
        verified: true,
        online: true,
        specialties: ["Fashion", "Beauty", "Lifestyle"],
        recentPosts: 5,
        averageLikes: 3400,
        demographics: { female: 75, male: 25, ageGroup: "18-34" },
        bio: "Latest fashion trends & style tips. DM for collaborations",
        totalCampaigns: 45,
        successRate: 92
      },
      {
        id: 2,
        name: "Foodie Paradise",
        handle: "@foodieparadise",
        profilePic: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
        followerCount: 125000,
        engagementRate: 5.1,
        niche: "Food & Cooking",
        location: "Delhi",
        pricing: { story: 800, post: 1500, reel: 2500 },
        rating: 4.9,
        totalReviews: 203,
        verified: true,
        online: false,
        specialties: ["Food", "Recipes", "Restaurant Reviews"],
        recentPosts: 3,
        averageLikes: 5200,
        demographics: { female: 60, male: 40, ageGroup: "25-44" },
        bio: "Delicious food content & restaurant reviews. Food brand promotions",
        totalCampaigns: 67,
        successRate: 96
      },
      {
        id: 3,
        name: "Tech Insights",
        handle: "@techinsights",
        profilePic: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
        followerCount: 45000,
        engagementRate: 3.8,
        niche: "Technology",
        location: "Bangalore",
        pricing: { story: 400, post: 900, reel: 1500 },
        rating: 4.6,
        totalReviews: 89,
        verified: false,
        online: true,
        specialties: ["Tech", "Gadgets", "Reviews"],
        recentPosts: 7,
        averageLikes: 1800,
        demographics: { female: 35, male: 65, ageGroup: "18-29" },
        bio: "Latest tech news & gadget reviews. Tech brand promotions welcome",
        totalCampaigns: 34,
        successRate: 88
      }
    ];

    setTimeout(() => {
      setPages(samplePages);
      setFilteredPages(samplePages);
      setLoading(false);
    }, 1500);
  }, []);

  // Filtering logic
  useEffect(() => {
    let filtered = pages.filter(page => {
      // Search filter
      if (searchTerm && !page.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
          !page.handle.toLowerCase().includes(searchTerm.toLowerCase()) &&
          !page.niche.toLowerCase().includes(searchTerm.toLowerCase())) {
        return false;
      }

      // Category filter
      if (selectedCategory !== 'all' && page.niche !== selectedCategory) return false;

      // Follower range filter
      if (followerRange !== 'all') {
        const followers = page.followerCount;
        switch (followerRange) {
          case '1k-10k': if (followers < 1000 || followers > 10000) return false; break;
          case '10k-50k': if (followers < 10000 || followers > 50000) return false; break;
          case '50k-100k': if (followers < 50000 || followers > 100000) return false; break;
          case '100k-500k': if (followers < 100000 || followers > 500000) return false; break;
          case '500k+': if (followers < 500000) return false; break;
        }
      }

      // Engagement rate filter
      if (engagementRange !== 'all') {
        const engagement = page.engagementRate;
        switch (engagementRange) {
          case 'high': if (engagement < 4.0) return false; break;
          case 'medium': if (engagement < 2.0 || engagement > 4.0) return false; break;
          case 'low': if (engagement > 2.0) return false; break;
        }
      }

      return true;
    });

    // Sorting
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'rating': return b.rating - a.rating;
        case 'followers': return b.followerCount - a.followerCount;
        case 'engagement': return b.engagementRate - a.engagementRate;
        case 'price': return a.pricing.post - b.pricing.post;
        default: return 0;
      }
    });

    setFilteredPages(filtered);
  }, [pages, searchTerm, selectedCategory, followerRange, engagementRange, priceRange, sortBy]);

  const categories = ['All', 'Fashion & Beauty', 'Food & Cooking', 'Technology', 'Travel & Lifestyle', 'Health & Fitness', 'Business', 'Entertainment'];
  const followerOptions = ['All', '1k-10k', '10k-50k', '50k-100k', '100k-500k', '500k+'];
  const engagementOptions = ['All', 'High (4%+)', 'Medium (2-4%)', 'Low (Below 2%)'];
  const sortOptions = ['Rating', 'Followers', 'Engagement Rate', 'Price (Low to High)', 'Price (High to Low)'];

  const formatFollowers = (count) => {
    if (count >= 1000000) return `${(count / 1000000).toFixed(1)}M`;
    if (count >= 1000) return `${(count / 1000).toFixed(0)}K`;
    return count.toString();
  };

  const openPageDetails = (page) => {
    setSelectedPage(page);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setSelectedPage(null);
    document.body.style.overflow = 'auto';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white shadow-sm"
      >
        <div className="container-custom py-8">
          <motion.h1
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-4xl md:text-5xl font-bold text-center mb-4"
          >
            Discover Instagram <span className="text-gradient">Pages</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, delay: 0.2 }}
            className="text-xl text-gray-600 text-center max-w-3xl mx-auto"
          >
            Connect with verified page owners for your logo promotion campaigns
          </motion.p>
        </div>
      </motion.div>

      {/* Search & Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="container-custom py-6"
      >
        <div className="bg-white p-6 rounded-xl shadow-lg mb-8">
          {/* Search Bar */}
          <div className="relative mb-6">
            <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 text-lg" />
            <input
              type="text"
              placeholder="Search pages, handles, or niches..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none text-lg"
            />
          </div>

          {/* Filters Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary"
              >
                {categories.map(cat => (
                  <option key={cat} value={cat === 'All' ? 'all' : cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Followers</label>
              <select
                value={followerRange}
                onChange={(e) => setFollowerRange(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary"
              >
                {followerOptions.map(opt => (
                  <option key={opt} value={opt === 'All' ? 'all' : opt}>{opt}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Engagement</label>
              <select
                value={engagementRange}
                onChange={(e) => setEngagementRange(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary"
              >
                {engagementOptions.map(opt => (
                  <option key={opt} value={opt === 'All' ? 'all' : opt.toLowerCase().split(' ')[0]}>{opt}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Sort By</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value.toLowerCase().replace(/\s+/g, ''))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary"
              >
                {sortOptions.map(opt => (
                  <option key={opt} value={opt.toLowerCase().replace(/\s+/g, '')}>{opt}</option>
                ))}
              </select>
            </div>

            <div className="flex items-end">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full bg-primary text-white py-2 px-4 rounded-lg font-semibold hover:bg-primary/90 transition-colors flex items-center justify-center space-x-2"
              >
                <FaFilter />
                <span>Apply Filters</span>
              </motion.button>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="flex justify-between items-center mb-6">
          <p className="text-gray-600">
            Showing <span className="font-semibold text-primary">{filteredPages.length}</span> verified pages
          </p>
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex items-center space-x-2 text-green-600"
          >
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span className="text-sm font-medium">Live Updates</span>
          </motion.div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex justify-center items-center h-64">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
              className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full"
            />
          </div>
        )}

        {/* Pages Grid */}
        {!loading && (
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            <AnimatePresence>
              {filteredPages.map((page) => (
                <motion.div
                  key={page.id}
                  layout
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  whileHover={{ 
                    scale: 1.05, 
                    y: -5,
                    boxShadow: '0 20px 40px rgba(0,0,0,0.1)'
                  }}
                  className="bg-white rounded-xl shadow-lg overflow-hidden cursor-pointer"
                  onClick={() => openPageDetails(page)}
                >
                  <PageCard page={page} compact={true} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}

        {/* Empty State */}
        {!loading && filteredPages.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <FaSearch className="text-4xl text-gray-400" />
            </div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-2">No pages found</h3>
            <p className="text-gray-600">Try adjusting your search filters</p>
          </motion.div>
        )}
      </motion.div>

      {/* Page Details Modal */}
      <AnimatePresence>
        {selectedPage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
            onClick={closeModal}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="bg-white rounded-2xl max-w-6xl w-full max-h-[90vh] overflow-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="p-6 border-b flex justify-between items-center sticky top-0 bg-white z-10">
                <h2 className="text-2xl font-bold">Page Details</h2>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={closeModal}
                  className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200"
                >
                  ✕
                </motion.button>
              </div>

              <PageDetailsModal page={selectedPage} onClose={closeModal} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// Compact Page Card for Grid View
const PageCard = ({ page, compact = false }) => {
  const getEngagementColor = (rate) => {
    if (rate >= 4) return 'text-green-600';
    if (rate >= 2) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <>
      {/* Header */}
      <div className="p-4 border-b">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center space-x-3">
            <motion.img
              whileHover={{ scale: 1.1 }}
              src={page.profilePic}
              alt={page.name}
              className="w-12 h-12 rounded-full object-cover"
            />
            <div>
              <h3 className="font-bold text-gray-900">{page.name}</h3>
              <p className="text-primary font-medium text-sm">{page.handle}</p>
              {page.verified && (
                <div className="flex items-center space-x-1 text-green-600 text-xs mt-1">
                  <FaCheckCircle />
                  <span>Verified</span>
                </div>
              )}
            </div>
          </div>
          {page.online && (
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="flex items-center space-x-1 text-green-600 text-xs"
            >
              <motion.div className="w-2 h-2 bg-green-500 rounded-full" />
              <span>Online</span>
            </motion.div>
          )}
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-2 text-center">
          <div>
            <div className="flex items-center justify-center space-x-1">
              <FaUsers className="text-gray-400 text-xs" />
              <span className="font-bold text-sm">{formatFollowers(page.followerCount)}</span>
            </div>
            <p className="text-xs text-gray-500">Followers</p>
          </div>
          <div>
            <div className={`flex items-center justify-center space-x-1 ${getEngagementColor(page.engagementRate)}`}>
              <FaHeart className="text-xs" />
              <span className="font-bold text-sm">{page.engagementRate}%</span>
            </div>
            <p className="text-xs text-gray-500">Engagement</p>
          </div>
          <div>
            <div className="flex items-center justify-center space-x-1">
              <FaStar className="text-yellow-400 text-xs" />
              <span className="font-bold text-sm">{page.rating}</span>
            </div>
            <p className="text-xs text-gray-500">Rating</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex items-center justify-between mb-3">
          <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-medium">
            {page.niche}
          </span>
          <span className="text-gray-600 text-xs flex items-center space-x-1">
            <FaMapMarkerAlt className="text-xs" />
            <span>{page.location}</span>
          </span>
        </div>

        {!compact && page.bio && (
          <p className="text-sm text-gray-600 mb-3 line-clamp-2">{page.bio}</p>
        )}

        {/* Pricing */}
        <div className="bg-gray-50 rounded-lg p-3 mb-3">
          <p className="text-xs font-medium text-gray-700 mb-2">Starting Prices:</p>
          <div className="flex justify-between text-xs">
            <span>Story: ₹{page.pricing.story}</span>
            <span>Post: ₹{page.pricing.post}</span>
            <span>Reel: ₹{page.pricing.reel}</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex space-x-2">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex-1 bg-primary text-white py-2 px-3 rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors flex items-center justify-center space-x-1"
          >
            <FaRupeeSign />
            <span>Book Now</span>
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex-1 border border-gray-300 text-gray-700 py-2 px-3 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors"
          >
            <FaEye className="inline mr-1" />
            View
          </motion.button>
        </div>
      </div>
    </>
  );
};

// Detailed Modal Component
const PageDetailsModal = ({ page, onClose }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [isBooking, setIsBooking] = useState(false);

  const tabs = [
    { id: 'overview', name: 'Overview', icon: '📊' },
    { id: 'analytics', name: 'Analytics', icon: '📈' },
    { id: 'portfolio', name: 'Portfolio', icon: '🖼️' },
    { id: 'reviews', name: 'Reviews', icon: '⭐' }
  ];

  const handleBooking = () => {
    setIsBooking(true);
    setTimeout(() => {
      setIsBooking(false);
      alert(`Booking request sent to ${page.name}! They will respond within 24 hours.`);
    }, 2000);
  };

  return (
    <div className="p-6">
      {/* Hero Section */}
      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div>
          <motion.img
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            src={page.profilePic}
            alt={page.name}
            className="w-full max-w-xs mx-auto rounded-2xl shadow-lg"
          />
        </div>
        <div className="space-y-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{page.name}</h1>
            <div className="flex items-center space-x-3 mb-2">
              <p className="text-xl text-primary font-semibold">{page.handle}</p>
              {page.verified && (
                <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium flex items-center space-x-1">
                  <FaCheckCircle />
                  <span>Verified</span>
                </span>
              )}
              {page.online && (
                <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                  Online Now
                </span>
              )}
            </div>
            <p className="text-gray-600">{page.bio}</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-sm text-gray-600 mb-1">Success Rate</p>
              <p className="text-2xl font-bold text-green-600">{page.successRate}%</p>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-sm text-gray-600 mb-1">Total Campaigns</p>
              <p className="text-2xl font-bold text-primary">{page.totalCampaigns}</p>
            </div>
          </div>

          <div className="flex space-x-3">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleBooking}
              disabled={isBooking}
              className="flex-1 bg-gradient-to-r from-primary to-secondary text-white py-3 rounded-lg font-semibold hover:shadow-lg transition-shadow flex items-center justify-center space-x-2"
            >
              {isBooking ? (
                <>
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                    className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                  />
                  <span>Processing...</span>
                </>
              ) : (
                <>
                  <FaRupeeSign />
                  <span>Book Promotion</span>
                </>
              )}
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-3 border-2 border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <FaBookmark />
            </motion.button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b mb-6">
        <div className="flex space-x-6">
          {tabs.map(tab => (
            <motion.button
              key={tab.id}
              whileHover={{ y: -2 }}
              onClick={() => setActiveTab(tab.id)}
              className={`py-3 px-2 border-b-2 transition-colors ${
                activeTab === tab.id
                  ? 'border-primary text-primary font-medium'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              <span className="mr-2">{tab.icon}</span>
              {tab.name}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div className="min-h-[300px]">
        {activeTab === 'overview' && (
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-6">
              <h3 className="text-xl font-bold mb-4">Page Statistics</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex items-center space-x-2 mb-1">
                    <FaUsers className="text-primary" />
                    <span className="font-bold text-2xl">{formatFollowers(page.followerCount)}</span>
                  </div>
                  <p className="text-sm text-gray-600">Followers</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex items-center space-x-2 mb-1">
                    <FaHeart className="text-pink-500" />
                    <span className="font-bold text-2xl">{page.engagementRate}%</span>
                  </div>
                  <p className="text-sm text-gray-600">Engagement</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex items-center space-x-2 mb-1">
                    <FaStar className="text-yellow-500" />
                    <span className="font-bold text-2xl">{page.rating}</span>
                  </div>
                  <p className="text-sm text-gray-600">Rating</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex items-center space-x-2 mb-1">
                    <FaThumbsUp className="text-green-500" />
                    <span className="font-bold text-2xl">{page.averageLikes.toLocaleString()}</span>
                  </div>
                  <p className="text-sm text-gray-600">Avg. Likes</p>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <h3 className="text-xl font-bold mb-4">Audience Demographics</h3>
              <div className="bg-gradient-to-br from-blue-50 to-purple-50 p-6 rounded-xl">
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <p className="text-3xl font-bold text-primary">{page.demographics.female}%</p>
                    <p className="text-sm text-gray-600">Female</p>
                  </div>
                  <div>
                    <p className="text-3xl font-bold text-secondary">{page.demographics.male}%</p>
                    <p className="text-sm text-gray-600">Male</p>
                  </div>
                  <div>
                    <p className="text-3xl font-bold text-accent">{page.demographics.ageGroup}</p>
                    <p className="text-sm text-gray-600">Age Group</p>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-semibold mb-3">Specialties</h4>
                <div className="flex flex-wrap gap-2">
                  {page.specialties.map((specialty, idx) => (
                    <span key={idx} className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm">
                      {specialty}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'analytics' && (
          <div className="space-y-6">
            <h3 className="text-xl font-bold mb-4">Performance Analytics</h3>
            <div className="bg-gray-50 p-6 rounded-xl">
              <p className="text-gray-600 text-center">Performance charts and growth metrics would appear here</p>
            </div>
          </div>
        )}

        {activeTab === 'portfolio' && (
          <div className="space-y-6">
            <h3 className="text-xl font-bold mb-4">Recent Campaigns</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {[1, 2, 3, 4, 5, 6].map(i => (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.05 }}
                  className="aspect-square bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center text-white text-2xl font-bold"
                >
                  LOGO {i}
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'reviews' && (
          <div className="space-y-6">
            <h3 className="text-xl font-bold mb-4">Client Reviews ({page.totalReviews})</h3>
            <div className="space-y-4">
              {[1, 2, 3].map(i => (
                <div key={i} className="border-b pb-4">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <div className="w-8 h-8 bg-gray-200 rounded-full"></div>
                      <div>
                        <p className="font-medium">Client {i}</p>
                        <div className="flex">
                          {[...Array(5)].map((_, j) => (
                            <FaStar key={j} className="text-yellow-400 text-xs" />
                          ))}
                        </div>
                      </div>
                    </div>
                    <span className="text-sm text-gray-500">2 days ago</span>
                  </div>
                  <p className="text-gray-600 text-sm">Excellent service! Great engagement and professional communication.</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PageMarketplace;