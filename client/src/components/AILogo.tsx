import React from "react";

interface AILogoProps {
  className?: string;
  size?: number;
}

export const AILogo: React.FC<AILogoProps> = ({ className = "", size = 32 }) => {
  return (
    <div 
      className={`rounded-xl bg-gradient-to-br from-violet-600 via-purple-600 to-indigo-700 flex items-center justify-center shadow-lg shadow-purple-500/25 ${className}`}
      style={{ width: size, height: size }}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ width: size * 0.65, height: size * 0.65 }}
      >
        {/* Central AI core */}
        <circle cx="12" cy="12" r="3" fill="white" />
        
        {/* Neural connections - outer ring */}
        <circle cx="12" cy="4" r="1.5" fill="white" />
        <circle cx="12" cy="20" r="1.5" fill="white" />
        <circle cx="4" cy="12" r="1.5" fill="white" />
        <circle cx="20" cy="12" r="1.5" fill="white" />
        
        {/* Diagonal nodes */}
        <circle cx="6.5" cy="6.5" r="1.2" fill="white" />
        <circle cx="17.5" cy="6.5" r="1.2" fill="white" />
        <circle cx="6.5" cy="17.5" r="1.2" fill="white" />
        <circle cx="17.5" cy="17.5" r="1.2" fill="white" />
        
        {/* Connection lines */}
        <path d="M12 9 L12 5.5" stroke="white" strokeWidth="1" strokeLinecap="round" />
        <path d="M12 15 L12 18.5" stroke="white" strokeWidth="1" strokeLinecap="round" />
        <path d="M9 12 L5.5 12" stroke="white" strokeWidth="1" strokeLinecap="round" />
        <path d="M15 12 L18.5 12" stroke="white" strokeWidth="1" strokeLinecap="round" />
        
        {/* Diagonal connections */}
        <path d="M10 10 L7.5 7.5" stroke="white" strokeWidth="0.8" strokeLinecap="round" />
        <path d="M14 10 L16.5 7.5" stroke="white" strokeWidth="0.8" strokeLinecap="round" />
        <path d="M10 14 L7.5 16.5" stroke="white" strokeWidth="0.8" strokeLinecap="round" />
        <path d="M14 14 L16.5 16.5" stroke="white" strokeWidth="0.8" strokeLinecap="round" />
        
        {/* Pulse effect rings */}
        <circle cx="12" cy="12" r="6" stroke="white" strokeWidth="0.5" fill="none" opacity="0.6" />
        <circle cx="12" cy="12" r="9" stroke="white" strokeWidth="0.3" fill="none" opacity="0.3" />
      </svg>
    </div>
  );
};

export default AILogo;
