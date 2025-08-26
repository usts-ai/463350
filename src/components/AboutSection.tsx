import React from 'react';
import { motion } from 'framer-motion';
import { teamMembers } from '../data/mockData';

const AboutSection: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.8 }
    }
  };

  return (
    <section id="apropos" className="py-20 px-4 md:px-8">
      <div className="container mx-auto">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <motion.span 
            className="bg-clip-text text-transparent bg-gradient-to-r from-[#007BFF] to-[#40E0D0] text-lg font-semibold"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Notre Mission
          </motion.span>
          <motion.h2 
            className="text-3xl md:text-4xl lg:text-5xl font-bold mt-2 mb-4 text-gray-900 dark:text-white"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            À Propos de Web2Web3
          </motion.h2>
          <motion.p 
            className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            Nous créons un pont entre le web traditionnel et la blockchain, en mettant l'accent sur les valeurs humaines et énergétiques.
          </motion.p>
        </motion.div>

        {/* Vision & Mission */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          <motion.div className="relative" variants={imageVariants}>
            <div className="absolute -top-5 -left-5 w-24 h-24 bg-[#007BFF]/10 rounded-full"></div>
            <div className="absolute -bottom-5 -right-5 w-32 h-32 bg-[#40E0D0]/10 rounded-full"></div>
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-xl h-full">
              <img
                src="https://images.unsplash.com/photo-1516321497487-e288fb19713f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="Notre Vision"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          <motion.div className="flex flex-col justify-center" variants={containerVariants}>
            <motion.h3 
              className="text-2xl font-bold mb-4 text-gray-900 dark:text-white"
              variants={itemVariants}
            >
              Notre Vision
            </motion.h3>
            <motion.p 
              className="text-gray-600 dark:text-gray-300 mb-6"
              variants={itemVariants}
            >
              Web2Web3 vise à créer un écosystème harmonieux où les technologies web traditionnelles et blockchain convergent pour offrir une expérience centrée sur l'humain et enrichie de valeurs spirituelles et énergétiques.
            </motion.p>
            <motion.p 
              className="text-gray-600 dark:text-gray-300"
              variants={itemVariants}
            >
              Nous croyons en un monde numérique où la technologie sert l'élévation collective et individuelle, en favorisant les échanges basés sur le don et la contribution plutôt que sur la simple extraction de valeur.
            </motion.p>
            
            <motion.div 
              className="grid grid-cols-2 gap-4 mt-8"
              variants={containerVariants}
            >
              <motion.div 
                className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md"
                variants={itemVariants}
                whileHover={{ y: -5 }}
              >
                <div className="w-12 h-12 bg-[#007BFF]/10 rounded-full flex items-center justify-center mb-3">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-[#007BFF]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h4 className="font-semibold mb-1 text-gray-900 dark:text-white">Innovation</h4>
                <p className="text-gray-600 dark:text-gray-400 text-sm">Exploration constante des frontières technologiques</p>
              </motion.div>
              
              <motion.div 
                className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md"
                variants={itemVariants}
                whileHover={{ y: -5 }}
              >
                <div className="w-12 h-12 bg-[#40E0D0]/10 rounded-full flex items-center justify-center mb-3">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-[#40E0D0]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                </div>
                <h4 className="font-semibold mb-1 text-gray-900 dark:text-white">Communauté</h4>
                <p className="text-gray-600 dark:text-gray-400 text-sm">Bâtir des liens forts entre les participants</p>
              </motion.div>
              
              <motion.div 
                className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md"
                variants={itemVariants}
                whileHover={{ y: -5 }}
              >
                <div className="w-12 h-12 bg-[#7B1FA2]/10 rounded-full flex items-center justify-center mb-3">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-[#7B1FA2]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </div>
                <h4 className="font-semibold mb-1 text-gray-900 dark:text-white">Spiritualité</h4>
                <p className="text-gray-600 dark:text-gray-400 text-sm">Intégration des dimensions énergétiques</p>
              </motion.div>
              
              <motion.div 
                className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md"
                variants={itemVariants}
                whileHover={{ y: -5 }}
              >
                <div className="w-12 h-12 bg-[#9C27B0]/10 rounded-full flex items-center justify-center mb-3">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-[#9C27B0]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <h4 className="font-semibold mb-1 text-gray-900 dark:text-white">Sécurité</h4>
                <p className="text-gray-600 dark:text-gray-400 text-sm">Protection des utilisateurs et de leurs actifs</p>
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Team Section */}
        <motion.div
          className="mt-20"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <motion.h3 
            className="text-2xl md:text-3xl font-bold mb-12 text-center text-gray-900 dark:text-white"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Notre Équipe Visionnaire
          </motion.h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.id}
                className="bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
              >
                <div className="h-60 overflow-hidden">
                  <motion.img
                    src={member.imageUrl}
                    alt={member.name}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.5 }}
                  />
                </div>
                <div className="p-6">
                  <h4 className="font-bold text-xl mb-1 text-gray-900 dark:text-white">{member.name}</h4>
                  <p className="text-[#007BFF] font-medium mb-3">{member.role}</p>
                  <p className="text-gray-600 dark:text-gray-300 text-sm mb-4">{member.bio}</p>
                  
                  <div className="flex space-x-3">
                    {member.socials.map((social, idx) => (
                      <motion.a
                        key={idx}
                        href={social.url}
                        className="w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center text-gray-600 dark:text-gray-300"
                        whileHover={{ scale: 1.2, backgroundColor: "#007BFF", color: "#FFFFFF" }}
                        whileTap={{ scale: 0.9 }}
                      >
                        {/* Simplified social icon */}
                        <span className="text-xs">{social.platform[0].toUpperCase()}</span>
                      </motion.a>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
