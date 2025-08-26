import React from 'react';
import { motion } from 'framer-motion';

interface ButtonProps {
  children: React.ReactNode;
  primary?: boolean;
  secondary?: boolean;
  outline?: boolean;
  className?: string;
  onClick?: () => void;
}

const Button: React.FC<ButtonProps> = ({
  children,
  primary = false,
  secondary = false,
  outline = false,
  className = '',
  onClick
}) => {
  const baseClasses = "px-6 py-3 rounded-full font-medium text-base transition-all duration-300 inline-flex items-center justify-center";
  
  let buttonClasses = "";
  if (primary) {
    buttonClasses = outline 
      ? "border-2 border-[#007BFF] text-[#007BFF] hover:bg-[#007BFF] hover:text-white" 
      : "bg-gradient-to-r from-[#007BFF] to-[#40E0D0] text-white hover:shadow-lg hover:shadow-[#40E0D0]/20";
  } else if (secondary) {
    buttonClasses = outline 
      ? "border-2 border-[#7B1FA2] text-[#7B1FA2] hover:bg-[#7B1FA2] hover:text-white" 
      : "bg-gradient-to-r from-[#7B1FA2] to-[#9C27B0] text-white hover:shadow-lg hover:shadow-[#9C27B0]/20";
  } else {
    buttonClasses = outline 
      ? "border-2 border-gray-800 text-gray-800 hover:bg-gray-800 hover:text-white" 
      : "bg-gray-800 text-white hover:bg-gray-700";
  }

  return (
    <motion.button
      className={`${baseClasses} ${buttonClasses} ${className}`}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
    >
      {children}
    </motion.button>
  );
};

export default Button;
