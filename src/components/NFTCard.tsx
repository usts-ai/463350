import React from 'react';
import { motion } from 'framer-motion';
import { NFT } from '../types';

interface NFTCardProps {
  nft: NFT;
  index: number;
}

const NFTCard: React.FC<NFTCardProps> = ({ nft, index }) => {
  return (
    <motion.div
      className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300 relative"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -10 }}
    >
      <div className="relative overflow-hidden aspect-square">
        <motion.img
          src={nft.imageUrl}
          alt={nft.name}
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.5 }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
          <p className="text-white text-sm mb-1">{nft.description}</p>
          <div className="flex justify-between items-center">
            <span className="text-white text-xs">{nft.category}</span>
            <span className="text-xs bg-white/20 backdrop-blur-md text-white px-2 py-1 rounded-full">
              Par {nft.creator}
            </span>
          </div>
        </div>
      </div>
      <div className="p-4">
        <div className="flex justify-between items-center mb-2">
          <h3 className="font-bold text-lg text-gray-800 dark:text-white">{nft.name}</h3>
          <motion.span
            className="text-[#007BFF] font-semibold"
            initial={{ scale: 1 }}
            whileHover={{ scale: 1.1 }}
          >
            {nft.price}
          </motion.span>
        </div>
        
        <div className="flex justify-between items-center">
          <span className="text-sm text-gray-500">{nft.category}</span>
          <motion.button
            className="text-sm bg-gradient-to-r from-[#007BFF] to-[#40E0D0] text-white px-3 py-1 rounded-full"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Acheter
          </motion.button>
        </div>
      </div>
      
      <motion.div 
        className="absolute top-3 right-3 bg-white/80 backdrop-blur-md w-8 h-8 rounded-full flex items-center justify-center cursor-pointer"
        whileHover={{ scale: 1.2 }}
        whileTap={{ scale: 0.9 }}
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-pink-500" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
        </svg>
      </motion.div>
    </motion.div>
  );
};

export default NFTCard;
