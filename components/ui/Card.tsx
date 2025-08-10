import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

const Card: React.FC<CardProps> = ({ children, className, style }) => {
  return (
    <div
      style={style}
      className={`
      bg-white/50 dark:bg-dark-card/50 
      backdrop-blur-lg 
      border border-gray-200/50 dark:border-gray-700/50
      rounded-xl shadow-lg 
      p-6
      transition-all duration-300
      ${className}
    `}>
      {children}
    </div>
  );
};

export default Card;
