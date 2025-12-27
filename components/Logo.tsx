
import React from 'react';

const Logo: React.FC<{ className?: string }> = ({ className = "w-10 h-10" }) => {
  return (
    <div className={`relative flex items-center justify-center p-1 bg-white rounded-xl shadow-sm ${className}`}>
      <svg 
        viewBox="0 0 100 100" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
      >
        <rect x="30" y="20" width="40" height="60" fill="black" />
        <circle cx="40" cy="35" r="8" fill="white" />
        <circle cx="40" cy="35" r="3" fill="black" />
        <rect x="55" y="45" width="15" height="5" fill="white" />
        <circle cx="62" cy="47.5" r="2" fill="black" />
        <path d="M50 30 L50 65 L40 65" stroke="white" strokeWidth="3" />
        <path d="M40 75 Q50 85 60 75" fill="white" />
        <path d="M40 75 L60 75" stroke="black" strokeWidth="1" />
        <line x1="30" y1="25" x2="70" y2="25" stroke="white" strokeWidth="1" />
        <line x1="30" y1="30" x2="70" y2="30" stroke="white" strokeWidth="1" />
      </svg>
    </div>
  );
};

export default Logo;
