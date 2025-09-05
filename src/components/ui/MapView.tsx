import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiNavigation, FiCrosshair } from 'react-icons/fi';

const MapView: React.FC = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <motion.div
      className={`bg-white rounded-xl shadow-sm overflow-hidden mb-6 transition-all duration-300 ${isExpanded ? 'h-80' : 'h-48'}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="relative w-full h-full">
        {/* Map Image */}
        <img 
          src="https://images.pexels.com/photos/38271/ipad-map-tablet-internet-38271.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" 
          alt="Carte de mission"
          className="w-full h-full object-cover"
        />
        
        {/* Overlay with route */}
        <div className="absolute inset-0 bg-transparent">
          <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path
              d="M20,80 Q40,30 60,60 T80,20"
              stroke="#007BFF"
              strokeWidth="3"
              fill="none"
              strokeLinecap="round"
              strokeDasharray="1, 0"
            />
            <circle cx="20" cy="80" r="3" fill="#007BFF" />
            <circle cx="80" cy="20" r="3" fill="red" />
          </svg>
        </div>

        {/* Overlay with controls */}
        <div className="absolute top-0 left-0 right-0 p-3 flex justify-between items-center bg-gradient-to-b from-black/30 to-transparent">
          <h3 className="text-white font-semibold text-shadow">Itinéraire en cours</h3>
          <motion.button
            className="bg-white/90 backdrop-blur-sm p-2 rounded-md text-gray-700"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsExpanded(!isExpanded)}
          >
            {isExpanded ? 'Réduire' : 'Agrandir'}
          </motion.button>
        </div>

        {/* Bottom controls */}
        <div className="absolute bottom-0 left-0 right-0 p-3 flex justify-between items-center">
          <div className="flex space-x-2">
            <motion.button
              className="bg-white/90 backdrop-blur-sm p-2 rounded-full text-gray-700"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <FiCrosshair size={20} />
            </motion.button>
            <motion.button
              className="bg-[#007BFF]/90 backdrop-blur-sm p-2 rounded-full text-white"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <FiNavigation size={20} />
            </motion.button>
          </div>

          <div className="bg-white/90 backdrop-blur-sm py-1 px-3 rounded-md text-sm font-medium flex items-center">
            <span className="text-[#007BFF]">23 min</span>
            <span className="mx-1 text-gray-500">•</span>
            <span>15.2 km</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default MapView;
