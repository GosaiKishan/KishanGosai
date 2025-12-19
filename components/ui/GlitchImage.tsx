
import React, { useMemo } from 'react';

interface GlitchImageProps {
  src: string;
  alt: string;
  className?: string;
  colors?: [string, string];
}

const GlitchImage: React.FC<GlitchImageProps> = ({ src, alt, className = "", colors }) => {
  
  // Randomize animation durations to prevent synced animations across multiple cards
  const randomDuration1 = useMemo(() => `${2 + Math.random()}s`, []);
  const randomDuration2 = useMemo(() => `${2.5 + Math.random()}s`, []);

  const style = {
    '--glitch-c1': colors?.[0], // Falls back to CSS default if undefined
    '--glitch-c2': colors?.[1],
    '--duration-1': randomDuration1,
    '--duration-2': randomDuration2,
  } as any; // Cast to any to support custom CSS variables

  return (
    <div className={`relative w-full h-full overflow-hidden glitch-container ${className}`} style={style}>
      {/* Main Image */}
      <img 
        src={src} 
        alt={alt} 
        className="w-full h-full object-cover transition-transform duration-700 hover:scale-105 relative z-10"
      />
      
      {/* Glitch Layers */}
      <div 
        className="absolute inset-0 bg-cover bg-center glitch-layer glitch-1 z-20"
        style={{ backgroundImage: `url(${src})` }}
      />
      <div 
        className="absolute inset-0 bg-cover bg-center glitch-layer glitch-2 z-20"
        style={{ backgroundImage: `url(${src})` }}
      />
      <div 
        className="absolute inset-0 bg-cover bg-center glitch-layer glitch-3 z-20"
        style={{ backgroundImage: `url(${src})` }}
      />
    </div>
  );
};

export default GlitchImage;
