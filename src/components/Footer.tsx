import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  const footerLinks = [
    {
      title: 'Plateforme',
      links: [
        { name: 'Explorer', url: '#explorer' },
        { name: 'Créer', url: '#creer' },
        { name: 'Connecter Wallet', url: '#wallet' },
        { name: 'Marketplace', url: '#marketplace' },
      ],
    },
    {
      title: 'Communauté',
      links: [
        { name: 'Discord', url: '#discord' },
        { name: 'Forum', url: '#forum' },
        { name: 'Événements', url: '#events' },
        { name: 'Programme Ambassadeur', url: '#ambassador' },
      ],
    },
    {
      title: 'Ressources',
      links: [
        { name: 'Blog', url: '#blog' },
        { name: 'Documentation', url: '#docs' },
        { name: 'Tutoriels', url: '#tutorials' },
        { name: 'Support', url: '#support' },
      ],
    },
    {
      title: 'Légal',
      links: [
        { name: 'Conditions d\'utilisation', url: '#terms' },
        { name: 'Politique de confidentialité', url: '#privacy' },
        { name: 'Mentions légales', url: '#legal' },
        { name: 'Cookies', url: '#cookies' },
      ],
    },
  ];

  const socialLinks = [
    { name: 'Twitter', icon: 'twitter', url: '#' },
    { name: 'Discord', icon: 'discord', url: '#' },
    { name: 'Instagram', icon: 'instagram', url: '#' },
    { name: 'LinkedIn', icon: 'linkedin', url: '#' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const childVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <footer className="bg-gradient-to-br from-gray-900 to-[#1A1A2E] text-white py-16">
      <div className="container mx-auto px-4 md:px-8">
        <motion.div 
          className="flex flex-col md:flex-row justify-between gap-10"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {/* Logo & Description */}
          <motion.div 
            className="md:w-1/4"
            variants={childVariants}
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-[#007BFF] to-[#40E0D0] rounded-full"></div>
              <span className="text-2xl font-bold">Web2Web3</span>
            </div>
            <p className="text-gray-400 mb-6">
              Explorez le pont entre le web traditionnel et la révolution blockchain.
              Ensemble, créons un futur numérique plus connecté et équitable.
            </p>
            
            {/* Social Media Links */}
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.url}
                  className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-[#007BFF] transition-colors duration-300"
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                >
                  {/* Simplified icon placeholders */}
                  <div className="w-5 h-5 flex items-center justify-center">
                    {social.name[0]}
                  </div>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Links Sections */}
          <motion.div 
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 md:w-2/3"
            variants={containerVariants}
          >
            {footerLinks.map((section, sectionIndex) => (
              <motion.div 
                key={sectionIndex}
                variants={childVariants}
                className="flex flex-col"
              >
                <h3 className="text-lg font-bold mb-4">{section.title}</h3>
                <ul className="space-y-2">
                  {section.links.map((link, linkIndex) => (
                    <motion.li key={linkIndex}>
                      <motion.a
                        href={link.url}
                        className="text-gray-400 hover:text-[#40E0D0] transition-colors duration-300"
                        whileHover={{ x: 5 }}
                      >
                        {link.name}
                      </motion.a>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Divider */}
        <motion.div 
          className="h-px bg-gradient-to-r from-transparent via-gray-700 to-transparent my-8"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        ></motion.div>

        {/* Copyright */}
        <motion.div 
          className="text-center text-gray-500"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          viewport={{ once: true }}
        >
          <p>&copy; {new Date().getFullYear()} Web2Web3. Tous droits réservés.</p>
          <p className="mt-2">Propulsé par la technologie blockchain pour un web plus équitable.</p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
