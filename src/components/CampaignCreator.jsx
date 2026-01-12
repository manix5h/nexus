// src/components/company-portal/CampaignCreator.jsx
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaBriefcase, FaImage, FaBullseye, FaRupeeSign, FaCalendar, 
  FaCheckCircle, FaUpload, FaHashtag, FaLink, FaPaperPlane,
  FaUsers, FaChartLine, FaShieldAlt, FaClock, FaSave
} from 'react-icons/fa';
import LogoUpload from './LogoUpload';

const CampaignCreator = () => {
  const [step, setStep] = useState(1);
  const [campaignData, setCampaignData] = useState({
    name: '',
    description: '',
    logo: null,
    postType: 'reel',
    budget: { total: '', perPost: '' },
    duration: '',
    targeting: {
      niches: [],
      followerRange: '',
      engagementRate: '',
      locations: []
    },
    requirements: {
      hashtags: [],
      mentions: [],
      callToAction: '',
      postingTime: '',
      captionTemplate: ''
    }
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const postTypes = [
    { id: 'reel', name: 'Instagram Reel', icon: '🎬', price: '₹500-2000', description: '15-60 second video with logo animation' },
    { id: 'post', name: 'Feed Post', icon: '🖼️', price: '₹300-1500', description: 'Image post with logo and caption' },
    { id: 'story', name: 'Instagram Story', icon: '📸', price: '₹200-800', description: '24-hour story with swipe-up link' },
    { id: 'carousel', name: 'Carousel Post', icon: '📚', price: '₹400-1800', description: 'Multiple images with logo integration' }
  ];

  const niches = ['Fashion', 'Food', 'Technology', 'Travel', 'Fitness', 'Beauty', 'Business', 'Lifestyle'];
  const popularHashtags = ['#brandpromotion', '#sponsored', '#ad', '#collaboration', '#brandawareness', '#marketing'];
  const locations = ['Mumbai', 'Delhi', 'Bangalore', 'Pune', 'Hyderabad', 'Chennai', 'Kolkata'];

  const nextStep = () => setStep(prev => Math.min(prev + 1, 4));
  const prevStep = () => setStep(prev => Math.max(prev - 1, 1));

  const handleCreateCampaign = async () => {
    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 3000));
    setIsSubmitting(false);
    setShowSuccess(true);
  };

  const addHashtag = (tag) => {
    if (!campaignData.requirements.hashtags.includes(tag)) {
      setCampaignData(prev => ({
        ...prev,
        requirements: {
          ...prev.requirements,
          hashtags: [...prev.requirements.hashtags, tag]
        }
      }));
    }
  };

  const removeHashtag = (tag) => {
    setCampaignData(prev => ({
      ...prev,
      requirements: {
        ...prev.requirements,
        hashtags: prev.requirements.hashtags.filter(h => h !== tag)
      }
    }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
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
            Create <span className="text-gradient">Campaign</span>
          </motion.h1>
          <p className="text-xl text-gray-600 text-center">Launch your logo promotion campaign in minutes</p>
        </div>
      </motion.div>

      {/* Progress Steps */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="container-custom py-6"
      >
        <div className="flex items-center justify-center space-x-4 mb-8">
          {[
            { step: 1, name: 'Basic Info', icon: <FaBriefcase /> },
            { step: 2, name: 'Logo & Content', icon: <FaImage /> },
            { step: 3, name: 'Targeting', icon: <FaBullseye /> },
            { step: 4, name: 'Budget', icon: <FaRupeeSign /> }
          ].map((item) => (
            <motion.div
              key={item.step}
              whileHover={{ scale: 1.1 }}
              className="flex flex-col items-center"
            >
              <div
                className={`w-12 h-12 rounded-full flex items-center justify-center ${
                  step >= item.step
                    ? 'bg-gradient-to-r from-primary to-secondary text-white'
                    : 'bg-gray-200 text-gray-600'
                }`}
              >
                {item.icon}
              </div>
              <span className={`text-xs mt-1 ${step >= item.step ? 'text-primary font-medium' : 'text-gray-500'}`}>
                {item.name}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Form Container */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-2xl shadow-xl p-8 max-w-4xl mx-auto"
        >
          {!showSuccess ? (
            <>
              {/* Step 1: Basic Information */}
              <AnimatePresence mode="wait">
                {step === 1 && (
                  <motion.div
                    initial={{ x: 50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: -50, opacity: 0 }}
                  >
                    <h2 className="text-2xl font-bold mb-6">Campaign Information</h2>
                    
                    <div className="space-y-6">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Campaign Name *</label>
                          <input
                            type="text"
                            value={campaignData.name}
                            onChange={(e) => setCampaignData({...campaignData, name: e.target.value})}
                            placeholder="Summer Logo Promotion"
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                            required
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Duration (days) *</label>
                          <select
                            value={campaignData.duration}
                            onChange={(e) => setCampaignData({...campaignData, duration: e.target.value})}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                            required
                          >
                            <option value="">Select duration</option>
                            <option value="7">7 days</option>
                            <option value="14">14 days</option>
                            <option value="30">30 days</option>
                            <option value="60">60 days</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Campaign Description</label>
                        <textarea
                          rows={4}
                          value={campaignData.description}
                          onChange={(e) => setCampaignData({...campaignData, description: e.target.value})}
                          placeholder="Describe your campaign goals, target audience, and expectations..."
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                        />
                      </div>

                      <div className="bg-blue-50 p-4 rounded-lg">
                        <div className="flex items-center space-x-2 mb-2">
                          <FaShieldAlt className="text-blue-600" />
                          <h4 className="font-semibold text-blue-900">Quality Assurance</h4>
                        </div>
                        <ul className="text-sm text-blue-800 space-y-1">
                          <li>• All pages are verified for authenticity</li>
                          <li>• Engagement rates are monitored regularly</li>
                          <li>• Money-back guarantee if posts don't go live</li>
                        </ul>
                      </div>
                    </div>

                    <div className="flex justify-end mt-8">
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={nextStep}
                        className="btn-primary"
                      >
                        Next: Logo & Content
                      </motion.button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Step 2: Logo & Content */}
              <AnimatePresence mode="wait">
                {step === 2 && (
                  <motion.div
                    initial={{ x: 50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: -50, opacity: 0 }}
                  >
                    <h2 className="text-2xl font-bold mb-6">Logo & Content Requirements</h2>
                    
                    {/* Post Type Selection */}
                    <div className="mb-6">
                      <label className="block text-sm font-medium text-gray-700 mb-4">Select Post Type *</label>
                      <div className="grid grid-cols-2 gap-4">
                        {postTypes.map((type) => (
                          <motion.div
                            key={type.id}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className={`border-2 rounded-lg p-4 cursor-pointer transition-all ${
                              campaignData.postType === type.id
                                ? 'border-primary bg-primary/5'
                                : 'border-gray-200 hover:border-gray-300'
                            }`}
                            onClick={() => setCampaignData({...campaignData, postType: type.id})}
                          >
                            <div className="text-3xl mb-2 text-center">{type.icon}</div>
                            <h4 className="font-semibold mb-1">{type.name}</h4>
                            <p className="text-sm text-gray-600 mb-2">{type.description}</p>
                            <p className="text-sm font-bold text-primary">{type.price}</p>
                          </motion.div>
                        ))}
                      </div>
                    </div>

                    {/* Logo Upload */}
                    <LogoUpload
                      onLogoUpload={(logo) => setCampaignData({...campaignData, logo})}
                    />

                    {/* Hashtags */}
                    <div className="mb-6">
                      <label className="block text-sm font-medium text-gray-700 mb-2">Required Hashtags</label>
                      <div className="flex flex-wrap gap-2 mb-2">
                        {popularHashtags.map((tag) => (
                          <motion.button
                            key={tag}
                            whileHover={{ scale: 1.05 }}
                            onClick={() => addHashtag(tag)}
                            className={`px-3 py-1 rounded-full text-sm transition-colors ${
                              campaignData.requirements.hashtags.includes(tag)
                                ? 'bg-primary text-white'
                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                            }`}
                          >
                            {tag}
                          </motion.button>
                        ))}
                      </div>
                      <input
                        type="text"
                        placeholder="Add custom hashtag and press Enter"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                        onKeyPress={(e) => {
                          if (e.key === 'Enter' && e.target.value) {
                            addHashtag(e.target.value);
                            e.target.value = '';
                          }
                        }}
                      />
                      <div className="flex flex-wrap gap-1 mt-2">
                        {campaignData.requirements.hashtags.map((tag) => (
                          <motion.span
                            key={tag}
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="bg-primary text-white px-2 py-1 rounded-full text-xs flex items-center space-x-1"
                          >
                            <span>{tag}</span>
                            <button onClick={() => removeHashtag(tag)} className="hover:text-red-300">×</button>
                          </motion.span>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Brand Mentions</label>
                        <input
                          type="text"
                          placeholder="@yourbrand"
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary"
                          onKeyPress={(e) => {
                            if (e.key === 'Enter' && e.target.value) {
                              setCampaignData(prev => ({
                                ...prev,
                                requirements: {
                                  ...prev.requirements,
                                  mentions: [...prev.requirements.mentions, e.target.value]
                                }
                              }));
                              e.target.value = '';
                            }
                          }}
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Call to Action</label>
                        <input
                          type="text"
                          value={campaignData.requirements.callToAction}
                          onChange={(e) => setCampaignData({...campaignData, requirements: {...campaignData.requirements, callToAction: e.target.value}})}
                          placeholder="Visit our website"
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary"
                        />
                      </div>
                    </div>

                    <div className="flex justify-between mt-8">
                      <button onClick={prevStep} className="btn-secondary">Previous</button>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={nextStep}
                        className="btn-primary"
                      >
                        Next: Targeting
                      </motion.button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Step 3: Targeting */}
              <AnimatePresence mode="wait">
                {step === 3 && (
                  <motion.div
                    initial={{ x: 50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: -50, opacity: 0 }}
                  >
                    <h2 className="text-2xl font-bold mb-6">Target Audience</h2>
                    
                    <div className="space-y-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Page Niches</label>
                        <div className="grid grid-cols-3 gap-3">
                          {niches.map(niche => (
                            <motion.label
                              key={niche}
                              whileHover={{ scale: 1.05 }}
                              className={`p-3 rounded-lg border-2 cursor-pointer transition-all ${
                                campaignData.targeting.niches.includes(niche)
                                  ? 'border-primary bg-primary/10'
                                  : 'border-gray-200 hover:border-gray-300'
                              }`}
                            >
                              <input
                                type="checkbox"
                                checked={campaignData.targeting.niches.includes(niche)}
                                onChange={(e) => {
                                  if (e.target.checked) {
                                    setCampaignData(prev => ({
                                      ...prev,
                                      targeting: {
                                        ...prev.targeting,
                                        niches: [...prev.targeting.niches, niche]
                                      }
                                    }));
                                  } else {
                                    setCampaignData(prev => ({
                                      ...prev,
                                      targeting: {
                                        ...prev.targeting,
                                        niches: prev.targeting.niches.filter(n => n !== niche)
                                      }
                                    }));
                                  }
                                }}
                                className="mr-2"
                              />
                              {niche}
                            </motion.label>
                          ))}
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Follower Range</label>
                          <select
                            value={campaignData.targeting.followerRange}
                            onChange={(e) => setCampaignData({...campaignData, targeting: {...campaignData.targeting, followerRange: e.target.value}})}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary"
                          >
                            <option value="">Any</option>
                            <option value="1k-10k">1K - 10K</option>
                            <option value="10k-50k">10K - 50K</option>
                            <option value="50k-100k">50K - 100K</option>
                            <option value="100k-500k">100K - 500K</option>
                            <option value="500k+">500K+</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Min Engagement Rate</label>
                          <select
                            value={campaignData.targeting.engagementRate}
                            onChange={(e) => setCampaignData({...campaignData, targeting: {...campaignData.targeting, engagementRate: e.target.value}})}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary"
                          >
                            <option value="">Any</option>
                            <option value="2">2%+</option>
                            <option value="3">3%+</option>
                            <option value="4">4%+</option>
                            <option value="5">5%+</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Target Locations</label>
                        <div className="flex flex-wrap gap-2">
                          {locations.map(location => (
                            <motion.button
                              key={location}
                              whileHover={{ scale: 1.05 }}
                              onClick={() => {
                                if (campaignData.targeting.locations.includes(location)) {
                                  setCampaignData(prev => ({
                                    ...prev,
                                    targeting: {
                                      ...prev.targeting,
                                      locations: prev.targeting.locations.filter(l => l !== location)
                                    }
                                  }));
                                } else {
                                  setCampaignData(prev => ({
                                    ...prev,
                                    targeting: {
                                      ...prev.targeting,
                                      locations: [...prev.targeting.locations, location]
                                    }
                                  }));
                                }
                              }}
                              className={`px-4 py-2 rounded-full transition-colors ${
                                campaignData.targeting.locations.includes(location)
                                  ? 'bg-primary text-white'
                                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                              }`}
                            >
                              {location}
                            </motion.button>
                          ))}
                        </div>
                      </div>

                      <div className="bg-yellow-50 p-4 rounded-lg">
                        <div className="flex items-center space-x-2 mb-2">
                          <FaBullseye className="text-yellow-600" />
                          <h4 className="font-semibold text-yellow-900">Smart Targeting</h4>
                        </div>
                        <p className="text-sm text-yellow-800">
                          Targeting more specific criteria may reduce available pages but increase campaign effectiveness.
                        </p>
                      </div>
                    </div>

                    <div className="flex justify-between mt-8">
                      <button onClick={prevStep} className="btn-secondary">Previous</button>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={nextStep}
                        className="btn-primary"
                      >
                        Next: Budget
                      </motion.button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Step 4: Budget & Submit */}
              <AnimatePresence mode="wait">
                {step === 4 && (
                  <motion.div
                    initial={{ x: 50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: -50, opacity: 0 }}
                  >
                    <h2 className="text-2xl font-bold mb-6">Budget & Review</h2>
                    
                    <div className="space-y-6">
                      {/* Budget Calculator */}
                      <div className="bg-gradient-to-br from-primary to-secondary p-6 rounded-xl text-white">
                        <h3 className="text-xl font-bold mb-4">Budget Calculator</h3>
                        <div className="grid grid-cols-3 gap-4 mb-4">
                          <div>
                            <p className="text-sm opacity-80">Estimated Reach</p>
                            <p className="text-2xl font-bold">{(campaignData.budget.total * 10).toLocaleString()}</p>
                          </div>
                          <div>
                            <p className="text-sm opacity-80">Pages Targeted</p>
                            <p className="text-2xl font-bold">≈ {Math.floor(campaignData.budget.total / 1000)}</p>
                          </div>
                          <div>
                            <p className="text-sm opacity-80">Est. Impressions</p>
                            <p className="text-2xl font-bold">{(campaignData.budget.total * 50).toLocaleString()}</p>
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Total Budget (₹) *</label>
                          <input
                            type="number"
                            value={campaignData.budget.total}
                            onChange={(e) => setCampaignData(prev => ({
                              ...prev,
                              budget: { ...prev.budget, total: e.target.value }
                            }))}
                            placeholder="10000"
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary"
                            required
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Per Post Budget (₹)</label>
                          <input
                            type="number"
                            value={campaignData.budget.perPost}
                            onChange={(e) => setCampaignData(prev => ({
                              ...prev,
                              budget: { ...prev.budget, perPost: e.target.value }
                            }))}
                            placeholder="1000"
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary"
                          />
                        </div>
                      </div>

                      <div className="bg-gray-50 p-4 rounded-lg">
                        <h4 className="font-semibold mb-2 flex items-center space-x-2">
                          <FaShieldAlt className="text-green-600" />
                          <span>Campaign Protection</span>
                        </h4>
                        <ul className="text-sm text-gray-700 space-y-1">
                          <li>✓ Money-back guarantee if posts don't go live</li>
                          <li>✓ Free revisions within 48 hours</li>
                          <li>✓ Dedicated campaign manager</li>
                          <li>✓ Real-time analytics dashboard</li>
                        </ul>
                      </div>

                      {/* Campaign Summary */}
                      <div className="border rounded-lg p-4">
                        <h4 className="font-semibold mb-3">Campaign Summary</h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span>Campaign Name:</span>
                            <span className="font-medium">{campaignData.name || 'Not set'}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Post Type:</span>
                            <span className="font-medium capitalize">{campaignData.postType}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Duration:</span>
                            <span className="font-medium">{campaignData.duration || 'Not set'} days</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Budget:</span>
                            <span className="font-medium">₹{campaignData.budget.total || '0'}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Target Niches:</span>
                            <span className="font-medium">{campaignData.targeting.niches.length || 'All'}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-between mt-8">
                      <button onClick={prevStep} className="btn-secondary">Previous</button>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={handleCreateCampaign}
                        disabled={isSubmitting}
                        className="btn-primary flex items-center space-x-2"
                      >
                        {isSubmitting ? (
                          <>
                            <motion.div
                              animate={{ rotate: 360 }}
                              transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                              className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                            />
                            <span>Creating...</span>
                          </>
                        ) : (
                          <>
                            <FaPaperPlane />
                            <span>Launch Campaign</span>
                          </>
                        )}
                      </motion.button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-12"
            >
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6"
              >
                <FaCheckCircle className="text-4xl text-green-600" />
              </motion.div>
              <h2 className="text-3xl font-bold mb-4">Campaign Launched Successfully!</h2>
              <p className="text-gray-600 mb-6">
                Your logo promotion campaign is now live. Page owners will start applying within minutes.
              </p>
              <div className="flex justify-center space-x-4">
                <button className="btn-primary">View Campaign Dashboard</button>
                <button className="btn-secondary">Create Another Campaign</button>
              </div>
            </motion.div>
          )}
        </motion.div>
      </motion.div>
    </div>
  );
};

export default CampaignCreator;