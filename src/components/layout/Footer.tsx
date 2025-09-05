import React from 'react';
import { motion } from 'framer-motion';
import { FiHome, FiList, FiMap, FiUser, FiMessageSquare } from 'react-icons/fi';

const Footer: React.FC = () => {
  const menuItems = [
    { icon: <FiHome size={22} />, label: 'Accueil' },
    { icon: <FiList size={22} />, label: 'Missions' },
    { icon: <FiMap size={22} />, label: 'Carte' },
    { icon: <FiMessageSquare size={22} />, label: 'Messages' },
    { icon: <FiUser size={22} />, label: 'Profil' },
  ];

  return (
    <motion.footer
      className="fixed bottom-0 left-0 right-0 bg-white shadow-[0_-4px_10px_rgba(0,0,0,0.1)] z-40 pb-safe"
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 100, damping: 20, delay: 0.2 }}
    >
      <div className="flex items-center justify-around h-16">
        {menuItems.map((item, index) => (
          <motion.div
            key={index}
            className="flex flex-col items-center justify-center cursor-pointer"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 * index }}
          >
            <div className={`${index === 0 ? 'text-[#007BFF]' : 'text-gray-500'}`}>
              {item.icon}
            </div>
            <span className={`text-xs mt-1 ${index === 0 ? 'text-[#007BFF] font-medium' : 'text-gray-500'}`}>
              {item.label}
            </span>
          </motion.div>
        ))}
      </div>
    </motion.footer>
  );
};

export default Footer;
