import React from 'react';

interface CookingLoaderProps {
  text?: string;
}

const CookingLoader: React.FC<CookingLoaderProps> = ({ text = "Cooking up data..." }) => {
  return (
    <div className="flex flex-col items-center justify-center py-12 w-full min-h-[300px] animate-fade-in">
      <div className="relative w-24 h-24">
        {/* Steam Animation */}
        <div className="absolute -top-8 left-1/2 -translate-x-1/2 flex justify-center gap-2">
          {[0, 1, 2].map((i) => (
             <div 
               key={i}
               className="w-1.5 h-6 bg-gray-300 dark:bg-gray-600 rounded-full opacity-0 origin-bottom"
               style={{ 
                 animation: `steam 2s infinite ease-out ${i * 0.3}s`
               }}
             />
          ))}
        </div>

        {/* Pot SVG */}
        <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-xl filter">
          {/* Pot Body */}
          <path d="M20 45 H80 V75 C80 88 70 95 50 95 C30 95 20 88 20 75 Z" fill="#D32F2F" />
          
          {/* Pot Highlight */}
          <path d="M25 50 Q 35 85 50 85" stroke="rgba(255,255,255,0.2)" strokeWidth="3" fill="none" />
          
          {/* Lid Rim */}
          <rect x="15" y="40" width="70" height="10" rx="3" fill="#B71C1C" />
          
          {/* Lid Handle */}
          <path d="M42 40 V32 A8 8 0 0 1 58 32 V40" stroke="#B71C1C" strokeWidth="6" fill="none" />
          <circle cx="50" cy="30" r="4" fill="#B71C1C" />
        </svg>
      </div>
      
      <p className="mt-6 text-sm font-bold text-slate-500 dark:text-slate-400 animate-pulse tracking-wider uppercase">
        {text}
      </p>

      {/* Inline Styles for Steam Animation */}
      <style>{`
        @keyframes steam {
          0% { transform: translateY(0) scaleY(1); opacity: 0; }
          40% { opacity: 0.7; }
          100% { transform: translateY(-25px) scaleY(1.5) scaleX(1.2); opacity: 0; }
        }
        .animate-fade-in {
          animation: fadeIn 0.5s ease-out forwards;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};

export default CookingLoader;