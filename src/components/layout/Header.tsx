import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { userProfile } from '../../data/missions';
import { FiBell, FiMenu, FiX } from 'react-icons/fi';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      setIsScrolled(scrollPosition > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { label: 'Tableau de bord', link: '#' },
    { label: 'Missions', link: '#' },
    { label: 'Historique', link: '#' },
    { label: 'Profil', link: '#' },
    { label: 'Support', link: '#' },
  ];

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 px-4 py-3 transition-all duration-300 ${
        isScrolled ? 'bg-[#007BFF] shadow-lg' : 'bg-[#007BFF]/90 backdrop-blur-md'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 120, damping: 20 }}
    >
      <div className="container mx-auto flex items-center justify-between">
        <div className="flex items-center">
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="mr-3"
          >
            <svg width="32" height="32" viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="white" strokeWidth="2" />
              <path d="M2 17L12 22L22 17" stroke="white" strokeWidth="2" />
              <path d="M2 12L12 17L22 12" stroke="white" strokeWidth="2" />
            </svg>
          </motion.div>
          <h1 className="text-white text-xl font-bold">TransportGo</h1>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-4">
          {menuItems.map((item, index) => (
            <motion.a
              key={index}
              href={item.link}
              className="text-white hover:text-blue-100 px-2 py-1 rounded-md text-sm"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {item.label}
            </motion.a>
          ))}
        </nav>

        {/* Right side elements - notifications and profile */}
        <div className="flex items-center">
          <motion.div
            className="relative mr-4 cursor-pointer"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <FiBell className="text-white text-xl" />
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">
              3
            </span>
          </motion.div>
          
          <div className="hidden md:flex items-center cursor-pointer">
            <motion.img
              src={userProfile.avatar}
              alt="Profile"
              className="w-8 h-8 rounded-full object-cover border-2 border-white"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            />
            <motion.span className="text-white text-sm ml-2">
              {userProfile.name}
            </motion.span>
          </div>

          {/* Mobile menu button */}
          <motion.button
            className="md:hidden text-white p-1"
            onClick={() => setIsOpen(!isOpen)}
            whileTap={{ scale: 0.9 }}
          >
            {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </motion.button>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <motion.div
          className="md:hidden bg-white absolute top-full left-0 right-0 shadow-lg"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="flex flex-col p-4">
            <div className="flex items-center mb-4 p-2 bg-gray-100 rounded-lg">
              <img
                src={userProfile.avatar}
                alt="Profile"
                className="w-10 h-10 rounded-full object-cover"
              />
              <div className="ml-3">
                <p className="font-medium">{userProfile.name}</p>
                <p className="text-sm text-gray-500">{userProfile.role}</p>
              </div>
            </div>

            {menuItems.map((item, index) => (
              <motion.a
                key={index}
                href={item.link}
                className="px-4 py-3 border-b border-gray-100 text-gray-800"
                whileTap={{ backgroundColor: '#f0f0f0' }}
              >
                {item.label}
              </motion.a>
            ))}
            
            <motion.button
              className="mt-4 bg-[#007BFF] text-white py-2 rounded-lg"
              whileTap={{ scale: 0.95 }}
            >
              Se déconnecter
            </motion.button>
          </div>
        </motion.div>
      )}
    </motion.header>
  );
};

export default Header;
