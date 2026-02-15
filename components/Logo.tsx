import React from 'react';
import { motion } from 'framer-motion';

interface LogoProps {
  size?: 'small' | 'default' | 'large';
  animated?: boolean;
}

export const Logo: React.FC<LogoProps> = ({ size = 'default', animated = true }) => {
  const sizeClasses = {
    small: 'text-xl',
    default: 'text-3xl',
    large: 'text-5xl md:text-6xl',
  };

  return (
    <div className={`font-brand font-black tracking-tighter flex items-center ${sizeClasses[size]} select-none`}>
      <motion.span 
        className="text-transparent bg-clip-text bg-gradient-to-br from-gray-100 to-gray-400 drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]"
        animate={animated ? { textShadow: ["0 0 5px rgba(255,255,255,0.1)", "0 0 15px rgba(255,255,255,0.4)", "0 0 5px rgba(255,255,255,0.1)"] } : {}}
        transition={{ duration: 2, repeat: Infinity }}
      >
        41
      </motion.span>
      <motion.span 
        className="ml-1 text-transparent bg-clip-text bg-gradient-to-r from-green-400 via-rose-500 to-violet-500"
        animate={animated ? { filter: ["hue-rotate(0deg)", "hue-rotate(30deg)", "hue-rotate(0deg)"] } : {}}
        transition={{ duration: 3, repeat: Infinity }}
      >
        Color
      </motion.span>
    </div>
  );
};
