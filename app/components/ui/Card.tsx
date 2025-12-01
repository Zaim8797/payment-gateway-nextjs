import React, { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
}

export const Card: React.FC<CardProps> = ({ children, className = "" }) => {
  return (
    <div
      className={`bg-white/80 backdrop-blur-md shadow-lg rounded-xl p-6 mx-6 border border-gray-200 ${className}`}
    >
      {children}
    </div>
  );
};
