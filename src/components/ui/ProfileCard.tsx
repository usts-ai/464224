import React from 'react';
import { motion } from 'framer-motion';
import { userProfile } from '../../data/missions';
import { FiStar, FiTruck, FiCheckCircle } from 'react-icons/fi';

const ProfileCard: React.FC = () => {
  return (
    <motion.div
      className="bg-white rounded-xl shadow-sm overflow-hidden mb-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="bg-gradient-to-r from-[#007BFF] to-[#40E0D0] p-4 flex items-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{
            type: "spring",
            stiffness: 260,
            damping: 20,
            delay: 0.2
          }}
        >
          <img
            src={userProfile.avatar}
            alt={userProfile.name}
            className="w-16 h-16 rounded-full border-4 border-white object-cover"
          />
        </motion.div>
        <div className="ml-4 text-white">
          <motion.h3
            className="text-xl font-semibold"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            {userProfile.name}
          </motion.h3>
          <motion.div
            className="flex items-center"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <span className="flex items-center mr-2">
              <FiStar className="text-yellow-300 mr-1" /> 
              {userProfile.rating}
            </span>
            <span className="text-sm opacity-80">{userProfile.role}</span>
          </motion.div>
          <motion.div
            className="text-xs opacity-80 mt-1"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
          >
            <span className="inline-flex items-center bg-green-500/30 px-2 py-0.5 rounded-full">
              <div className="w-2 h-2 bg-green-400 rounded-full mr-1"></div>
              {userProfile.availabilityStatus}
            </span>
          </motion.div>
        </div>
      </div>

      <div className="p-4">
        <div className="flex justify-between mb-4">
          <motion.div 
            className="flex flex-col items-center" 
            whileHover={{ scale: 1.05 }}
          >
            <div className="bg-blue-100 w-10 h-10 rounded-full flex items-center justify-center mb-1">
              <FiTruck className="text-[#007BFF]" />
            </div>
            <p className="text-xs text-gray-500">Véhicule</p>
            <p className="text-sm font-medium">{userProfile.vehicleType}</p>
          </motion.div>

          <motion.div 
            className="flex flex-col items-center" 
            whileHover={{ scale: 1.05 }}
          >
            <div className="bg-green-100 w-10 h-10 rounded-full flex items-center justify-center mb-1">
              <FiCheckCircle className="text-green-500" />
            </div>
            <p className="text-xs text-gray-500">Missions</p>
            <p className="text-sm font-medium">{userProfile.totalMissions}</p>
          </motion.div>

          <motion.div 
            className="flex flex-col items-center"
            whileHover={{ scale: 1.05 }}
          >
            <div className="bg-purple-100 w-10 h-10 rounded-full flex items-center justify-center mb-1">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-purple-600">
                <circle cx="12" cy="12" r="10"></circle>
                <polyline points="12 6 12 12 16 14"></polyline>
              </svg>
            </div>
            <p className="text-xs text-gray-500">Activité</p>
            <p className="text-sm font-medium">{userProfile.lastConnection}</p>
          </motion.div>
        </div>

        <motion.button
          className="w-full bg-[#007BFF] text-white py-2 rounded-lg flex items-center justify-center text-sm font-medium"
          whileHover={{ scale: 1.02, backgroundColor: '#0066CC' }}
          whileTap={{ scale: 0.98 }}
        >
          Voir mon profil complet
        </motion.button>
      </div>
    </motion.div>
  );
};

export default ProfileCard;
