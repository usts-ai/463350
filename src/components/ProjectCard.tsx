import React from 'react';
import { motion } from 'framer-motion';
import { Project } from '../types';

interface ProjectCardProps {
  project: Project;
  index: number;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, index }) => {
  // Calculate percentage of funding
  const fundingPercentage = () => {
    const current = parseFloat(project.currentFunding.split(' ')[0]);
    const goal = parseFloat(project.fundingGoal.split(' ')[0]);
    return Math.min(100, (current / goal) * 100);
  };

  return (
    <motion.div
      className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -10 }}
    >
      <div className="relative overflow-hidden h-48">
        <motion.img
          src={project.imageUrl}
          alt={project.title}
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.5 }}
        />
        <div className="absolute top-3 right-3 bg-white/80 backdrop-blur-md px-3 py-1 rounded-full text-xs font-medium text-gray-800">
          {project.category}
        </div>
      </div>
      
      <div className="p-5">
        <h3 className="font-bold text-xl mb-2 text-gray-800 dark:text-white">{project.title}</h3>
        <p className="text-gray-600 dark:text-gray-300 text-sm mb-4 line-clamp-2">{project.description}</p>
        
        <div className="mb-4">
          <div className="flex justify-between text-sm mb-1">
            <span className="text-gray-600 dark:text-gray-400">Financement</span>
            <span className="font-medium text-[#007BFF]">
              {project.currentFunding} / {project.fundingGoal}
            </span>
          </div>
          <div className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-[#007BFF] to-[#40E0D0]"
              style={{ width: `${fundingPercentage()}%` }}
              initial={{ width: 0 }}
              whileInView={{ width: `${fundingPercentage()}%` }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.2 }}
            />
          </div>
        </div>
        
        <div className="flex items-center justify-between">
          <span className="text-gray-500 text-xs dark:text-gray-400">
            {project.backers} contributeurs
          </span>
          <motion.button
            className="px-4 py-2 rounded-full bg-gradient-to-r from-[#007BFF] to-[#40E0D0] text-white text-sm font-medium"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Soutenir
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;
