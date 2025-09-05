import React from 'react';
import { motion } from 'framer-motion';
import { Mission } from '../../data/missions';
import { FiMapPin, FiClock, FiArrowRight, FiTruck, FiDollarSign } from 'react-icons/fi';

interface MissionCardProps {
  mission: Mission;
  onClick?: () => void;
}

const MissionCard: React.FC<MissionCardProps> = ({ mission, onClick }) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-amber-100 text-amber-600';
      case 'in-progress':
        return 'bg-blue-100 text-blue-600';
      case 'completed':
        return 'bg-green-100 text-green-600';
      default:
        return 'bg-gray-100 text-gray-600';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'pending':
        return 'En attente';
      case 'in-progress':
        return 'En cours';
      case 'completed':
        return 'Terminée';
      default:
        return status;
    }
  };

  return (
    <motion.div
      className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden mb-4"
      whileHover={{ 
        scale: 1.02,
        boxShadow: '0 10px 25px rgba(0, 123, 255, 0.1)' 
      }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      onClick={onClick}
    >
      <div className="p-4">
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-lg font-semibold text-gray-800">{mission.title}</h3>
          <span className={`text-xs px-2 py-1 rounded-full font-medium ${getStatusColor(mission.status)}`}>
            {getStatusText(mission.status)}
          </span>
        </div>
        
        <p className="text-sm text-gray-500 mb-3">Client: {mission.client}</p>
        
        <div className="flex items-center text-sm text-gray-600 mb-3">
          <FiTruck className="mr-2 text-[#007BFF]" />
          <span>{mission.type}</span>
        </div>

        <div className="space-y-2 mb-4">
          <div className="flex items-start">
            <div className="mt-1">
              <FiMapPin className="text-[#007BFF]" />
            </div>
            <div className="ml-3">
              <p className="text-xs text-gray-500">Départ</p>
              <p className="text-sm">{mission.pickup.address}</p>
              <div className="flex items-center text-xs text-gray-500 mt-1">
                <FiClock className="mr-1" />
                {mission.pickup.time}
              </div>
            </div>
          </div>
          
          <div className="flex justify-center my-1">
            <div className="h-6 border-l border-dashed border-gray-300"></div>
          </div>
          
          <div className="flex items-start">
            <div className="mt-1">
              <FiMapPin className="text-red-500" />
            </div>
            <div className="ml-3">
              <p className="text-xs text-gray-500">Arrivée</p>
              <p className="text-sm">{mission.delivery.address}</p>
              <div className="flex items-center text-xs text-gray-500 mt-1">
                <FiClock className="mr-1" />
                {mission.delivery.time}
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-between items-center pt-3 border-t border-gray-100">
          <div className="flex items-center text-sm">
            <span className="flex items-center text-gray-600 mr-4">
              <FiArrowRight className="mr-1 text-gray-400" />
              {mission.distance}
            </span>
            <span className="flex items-center text-[#007BFF] font-medium">
              <FiDollarSign className="mr-1" />
              {mission.price}
            </span>
          </div>
          <motion.button
            className="bg-[#007BFF] text-white text-sm px-4 py-2 rounded-md flex items-center"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {mission.status === 'pending' ? 'Accepter' : mission.status === 'in-progress' ? 'Détails' : 'Voir'}
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default MissionCard;
