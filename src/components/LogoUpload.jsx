// src/components/company-portal/LogoUpload.jsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaUpload, FaImage, FaCheckCircle } from 'react-icons/fa';

const LogoUpload = ({ onLogoUpload }) => {
  const [dragActive, setDragActive] = useState(false);
  const [uploadedLogo, setUploadedLogo] = useState(null);
  const fileInputRef = useRef(null);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleFile = (file) => {
    if (file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setUploadedLogo(e.target.result);
        onLogoUpload(e.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="mb-6">
      <label className="block text-sm font-medium text-gray-700 mb-2">Upload Logo *</label>
      <div
        className={`border-2 border-dashed rounded-lg p-8 text-center transition-all ${
          dragActive ? 'border-primary bg-primary/5' : 'border-gray-300'
        }`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <input
          ref={fileInputRef}
          type="file"
          className="hidden"
          accept="image/*"
          onChange={(e) => e.target.files && handleFile(e.target.files[0])}
        />
        
        {!uploadedLogo ? (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-3"
          >
            <FaUpload className="text-4xl text-gray-400 mx-auto" />
            <div>
              <p className="text-lg font-medium">Drag & drop your logo here</p>
              <p className="text-gray-500">or</p>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="mt-2 px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
              >
                Browse Files
              </button>
            </div>
            <p className="text-sm text-gray-400">Supports: PNG, JPG, SVG (Max 5MB)</p>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-3"
          >
            <motion.img
              src={uploadedLogo}
              alt="Uploaded logo"
              className="max-w-32 max-h-32 mx-auto rounded-lg shadow-md"
              whileHover={{ scale: 1.05 }}
            />
            <div className="flex justify-center space-x-3">
              <motion.button
                whileHover={{ scale: 1.05 }}
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="px-4 py-2 border-2 border-primary text-primary rounded-lg hover:bg-primary hover:text-white transition-colors"
              >
                Change Logo
              </motion.button>
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="flex items-center space-x-1 text-green-600"
              >
                <FaCheckCircle />
                <span>Uploaded</span>
              </motion.div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default LogoUpload;