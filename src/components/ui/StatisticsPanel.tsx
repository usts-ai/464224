import React from 'react';
import { motion } from 'framer-motion';
import { missionStats } from '../../data/missions';
import { FiTruck, FiClock, FiCheckCircle, FiDollarSign, FiMapPin, FiStar } from 'react-icons/fi';

const StatisticsPanel: React.FC = () => {
  const stats = [
    { 
      icon: <FiClock className="text-amber-500" size={18} />,
      label: 'En attente', 
      value: missionStats.pending,
      color: 'bg-amber-50 text-amber-500',
    },
    { 
      icon: <FiTruck className="text-blue-500" size={18} />,
      label: 'En cours', 
      value: missionStats.inProgress,
      color: 'bg-blue-50 text-blue-500',
    },
    { 
      icon: <FiCheckCircle className="text-green-500" size={18} />,
      label: 'Terminées', 
      value: missionStats.completed,
      color: 'bg-green-50 text-green-500',
    },
    { 
      icon: <FiDollarSign className="text-purple-500" size={18} />,
      label: 'Gains', 
      value: missionStats.totalEarnings,
      color: 'bg-purple-50 text-purple-500',
    },
    { 
      icon: <FiMapPin className="text-red-500" size={18} />,
      label: 'Distance', 
      value: missionStats.distanceTraveled,
      color: 'bg-red-50 text-red-500',
    },
    { 
      icon: <FiStar className="text-amber-500" size={18} />,
      label: 'Évaluation', 
      value: missionStats.averageRating,
      color: 'bg-amber-50 text-amber-500',
    },
  ];

  return (
    <motion.div
      className="bg-white rounded-xl shadow-sm p-4 mb-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <h2 className="text-lg font-semibold text-gray-800 mb-4">Vos statistiques</h2>
      <div className="grid grid-cols-3 gap-3">
        {stats.map((stat, index) => (
          <motion.div
            key={index}
            className={`${stat.color} rounded-lg p-3 flex flex-col items-center justify-center`}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <div className="mb-1">{stat.icon}</div>
            <p className="text-sm text-center">{stat.label}</p>
            <p className="font-bold text-center">{stat.value}</p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default StatisticsPanel;
