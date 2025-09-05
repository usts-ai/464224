import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import Header from '../../components/layout/Header';
import Footer from '../../components/layout/Footer';
import ProfileCard from '../../components/ui/ProfileCard';
import StatisticsPanel from '../../components/ui/StatisticsPanel';
import MapView from '../../components/ui/MapView';
import MissionCard from '../../components/ui/MissionCard';
import { missions } from '../../data/missions';
import { FiSearch, FiFilter, FiBell, FiChevronRight } from 'react-icons/fi';

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

const HomePage: React.FC = () => {
  useEffect(() => {
    // Simuler un délai de chargement pour l'effet
    const timer = setTimeout(() => {
      window.scrollTo(0, 0);
    }, 100);
    
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="bg-gray-50 min-h-screen pb-20 pt-16">
      <Header />
      
      <div className="container mx-auto px-4 pt-2">
        {/* Salutation et notification */}
        <motion.div 
          className="flex justify-between items-center mb-6"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Bonjour, Thomas</h1>
            <p className="text-gray-500">Prêt pour votre journée ?</p>
          </div>
          <motion.div 
            className="relative"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <FiBell size={24} className="text-[#007BFF]" />
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">3</span>
          </motion.div>
        </motion.div>

        {/* Barre de recherche */}
        <motion.div 
          className="relative mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
        >
          <input
            type="text"
            placeholder="Rechercher une mission..."
            className="w-full bg-white rounded-xl border-none pl-10 pr-4 py-3 shadow-sm focus:outline-none focus:ring-2 focus:ring-[#007BFF]"
          />
          <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <motion.button
            className="absolute right-3 top-1/2 transform -translate-y-1/2 bg-gray-100 p-1 rounded-md"
            whileHover={{ scale: 1.1, backgroundColor: '#f0f0f0' }}
            whileTap={{ scale: 0.9 }}
          >
            <FiFilter className="text-gray-500" />
          </motion.button>
        </motion.div>

        {/* Carte du chauffeur */}
        <ProfileCard />

        {/* Vue de la carte */}
        <MapView />

        {/* Statistiques */}
        <StatisticsPanel />

        {/* Liste des missions */}
        <div className="mb-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold text-gray-800">Vos missions</h2>
            <motion.button
              className="text-sm text-[#007BFF] flex items-center"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Voir tout <FiChevronRight size={16} />
            </motion.button>
          </div>
          
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
          >
            {missions.slice(0, 3).map((mission) => (
              <motion.div key={mission.id} variants={item}>
                <MissionCard mission={mission} />
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Bouton d'action principal */}
        <motion.div
          className="fixed bottom-20 right-4 z-30"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ 
            type: "spring",
            stiffness: 260,
            damping: 20,
            delay: 0.5
          }}
        >
          <motion.button
            className="bg-[#007BFF] w-14 h-14 rounded-full shadow-lg flex items-center justify-center text-white"
            whileHover={{ scale: 1.1, boxShadow: "0 8px 20px rgba(0, 123, 255, 0.3)" }}
            whileTap={{ scale: 0.9 }}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="12" y1="5" x2="12" y2="19"></line>
              <line x1="5" y1="12" x2="19" y2="12"></line>
            </svg>
          </motion.button>
        </motion.div>
      </div>

      <Footer />
    </div>
  );
};

export default HomePage;
