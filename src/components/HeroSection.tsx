import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import Button from './Button';

const HeroSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  // Parallax effect on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const scrollY = window.scrollY;
      const parallaxElements = containerRef.current.querySelectorAll('.parallax');
      
      parallaxElements.forEach((element, index) => {
        const speed = 0.1 + (index * 0.05);
        const yPos = scrollY * speed;
        const htmlElement = element as HTMLElement;
        htmlElement.style.transform = `translateY(${-yPos}px)`;
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" }
    }
  };

  return (
    <div className="relative min-h-screen flex items-center pt-20 pb-20 overflow-hidden" ref={containerRef}>
      {/* Background Graphics */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-10 left-1/4 w-64 h-64 bg-[#007BFF]/10 rounded-full filter blur-3xl parallax"></div>
        <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-[#40E0D0]/10 rounded-full filter blur-3xl parallax"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#7B1FA2]/5 rounded-full filter blur-3xl parallax"></div>
      </div>

      {/* Grid Pattern */}
      <div className="absolute inset-0 z-0 opacity-10 bg-grid-pattern parallax" style={{ backgroundImage: 'radial-gradient(circle, #333 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>

      {/* Content */}
      <div className="container mx-auto px-4 md:px-8 relative z-10 flex flex-col lg:flex-row items-center">
        <motion.div
          className="lg:w-1/2 mb-12 lg:mb-0"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.span 
            className="inline-block px-4 py-2 rounded-full bg-white/10 backdrop-blur-md text-[#007BFF] font-medium mb-5"
            variants={itemVariants}
          >
            La révolution Web2Web3 commence ici
          </motion.span>
          
          <motion.h1 
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight text-gray-900 dark:text-white"
            variants={itemVariants}
          >
            Explorez le <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#007BFF] to-[#40E0D0]">futur numérique</span> avec les NFTs
          </motion.h1>
          
          <motion.p 
            className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-lg"
            variants={itemVariants}
          >
            Une plateforme qui connecte le web traditionnel à la blockchain, offrant une expérience unique alliant technologie et valeurs humaines.
          </motion.p>
          
          <motion.div 
            className="flex flex-wrap gap-4"
            variants={itemVariants}
          >
            <Button primary>Explorer les NFTs</Button>
            <Button outline>Créer votre NFT</Button>
          </motion.div>
          
          <motion.div 
            className="mt-10 flex items-center gap-8"
            variants={itemVariants}
          >
            <div>
              <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">12K+</div>
              <div className="text-gray-500">Utilisateurs</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">35K+</div>
              <div className="text-gray-500">NFTs Créés</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">250+</div>
              <div className="text-gray-500">ETH Échangés</div>
            </div>
          </motion.div>
        </motion.div>

        <motion.div 
          className="lg:w-1/2 relative"
          initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          <div className="relative w-full h-[500px] md:h-[600px]">
            {/* NFT Showcase */}
            <motion.div 
              className="absolute top-0 left-10 w-52 h-52 md:w-64 md:h-64 rounded-2xl overflow-hidden shadow-2xl"
              animate={{ y: [0, -15, 0], rotate: [-2, 2, -2] }}
              transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
              whileHover={{ scale: 1.05, rotate: 0 }}
            >
              <img 
                src="https://images.unsplash.com/photo-1634986666676-ec8fd927c23d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="NFT Art" 
                className="w-full h-full object-cover"
              />
            </motion.div>
            
            <motion.div 
              className="absolute top-1/4 right-0 w-64 h-64 md:w-80 md:h-80 rounded-2xl overflow-hidden shadow-2xl"
              animate={{ y: [0, 20, 0], rotate: [2, -2, 2] }}
              transition={{ repeat: Infinity, duration: 7, ease: "easeInOut", delay: 0.5 }}
              whileHover={{ scale: 1.05, rotate: 0 }}
            >
              <img 
                src="https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="NFT Digital Art" 
                className="w-full h-full object-cover"
              />
            </motion.div>
            
            <motion.div 
              className="absolute bottom-0 left-20 w-56 h-56 md:w-72 md:h-72 rounded-2xl overflow-hidden shadow-2xl"
              animate={{ y: [0, 15, 0], rotate: [0, -3, 0] }}
              transition={{ repeat: Infinity, duration: 8, ease: "easeInOut", delay: 1 }}
              whileHover={{ scale: 1.05, rotate: 0 }}
            >
              <img 
                src="https://images.unsplash.com/photo-1618172193622-ae2d025f4032?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="NFT Collection" 
                className="w-full h-full object-cover"
              />
            </motion.div>
            
            {/* Floating elements */}
            <motion.div 
              className="absolute top-20 right-32 w-20 h-20 rounded-full bg-gradient-to-r from-[#007BFF] to-[#40E0D0]"
              animate={{ scale: [1, 1.2, 1], opacity: [0.7, 1, 0.7] }}
              transition={{ repeat: Infinity, duration: 4 }}
            ></motion.div>
            
            <motion.div 
              className="absolute bottom-32 left-10 w-12 h-12 rounded-full bg-gradient-to-r from-[#7B1FA2] to-[#9C27B0]"
              animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0.8, 0.5] }}
              transition={{ repeat: Infinity, duration: 3.5, delay: 0.5 }}
            ></motion.div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.5 }}
      >
        <motion.div 
          className="w-8 h-12 border-2 border-gray-400 rounded-full flex justify-center items-start p-1"
          animate={{ y: [0, 5, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        >
          <motion.div 
            className="w-1.5 h-3 bg-gray-400 rounded-full"
            animate={{ y: [0, 5, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          ></motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default HeroSection;
