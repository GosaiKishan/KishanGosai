import React from 'react';

interface HamburgerIconProps {
  isOpen?: boolean;
  size?: string;
  color?: string;
}

const HamburgerIcon: React.FC<HamburgerIconProps> = ({ 
  isOpen = false,
  size = '32px',
  color = '#000000',
}) => {
  return (
    <div 
      className={`relative flex items-center justify-center transition-all duration-500 ease-in-out ${isOpen ? 'rotate-90' : 'rotate-0'}`}
      style={{ width: size, height: size }}
    >
      <style>{`
        .custom-menu-loader {
          width: 100%;
          height: 100%;
          aspect-ratio: 1;
          --c: no-repeat linear-gradient(${color} 0 0);
          background: 
            var(--c) 0 0, 
            var(--c) 50% 50%, 
            var(--c) 100% 100%;
          animation: l17-menu 1s infinite alternate;
          transition: all 0.4s ease;
        }

        @keyframes l17-menu {
          0%, 10% { background-size: 20% 100%, 20% 100%, 20% 100%; }
          50% { background-size: 20% 20%, 20% 20%, 20% 20%; }
          90%, 100% { background-size: 100% 20%, 100% 20%, 100% 20%; }
        }

        .custom-menu-loader.is-open {
          animation: none;
          background: 
            /* Forming an X using gradients */
            linear-gradient(45deg, transparent 45%, ${color} 45%, ${color} 55%, transparent 55%),
            linear-gradient(-45deg, transparent 45%, ${color} 45%, ${color} 55%, transparent 55%);
          background-size: 100% 100%, 100% 100%;
          transform: scale(0.9);
        }

        /* Hover effect to sync with the loader's movement */
        .group:hover .custom-menu-loader:not(.is-open) {
          filter: drop-shadow(0 0 2px rgba(99, 102, 241, 0.5));
          animation-duration: 0.6s; /* Speed up on hover */
        }
      `}</style>
      
      <div className={`custom-menu-loader ${isOpen ? 'is-open' : ''}`} />
    </div>
  );
};

export default HamburgerIcon;