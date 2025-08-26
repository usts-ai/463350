import React from 'react';
import { motion } from 'framer-motion';
import { StatData } from '../types';

interface StatCardProps {
  stat: StatData;
  index: number;
}

const StatCard: React.FC<StatCardProps> = ({ stat, index }) => {
  return (
    <motion.div
      className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300"
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      whileHover={{ y: -5 }}
    >
      <div className="flex flex-col">
        <span className="text-gray-500 dark:text-gray-400 text-sm font-medium mb-1">{stat.label}</span>
        <div className="flex items-end justify-between">
          <span className="text-3xl font-bold text-gray-800 dark:text-white">{stat.value}</span>
          {stat.change && (
            <div className={`flex items-center ${stat.isPositive ? 'text-green-500' : 'text-red-500'}`}>
              <span className="text-sm font-semibold">
                {stat.change}
              </span>
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                className={`h-5 w-5 ${stat.isPositive ? '' : 'transform rotate-180'}`}
                viewBox="0 0 20 20" 
                fill="currentColor"
              >
                <path 
                  fillRule="evenodd" 
                  d="M5.293 7.707a1 1 0 010-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 01-1.414 1.414L11 5.414V17a1 1 0 11-2 0V5.414L6.707 7.707a1 1 0 01-1.414 0z" 
                  clipRule="evenodd" 
                />
              </svg>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default StatCard;
