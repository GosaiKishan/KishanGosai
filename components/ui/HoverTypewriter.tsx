import React, { useState, useRef, useEffect } from 'react';

interface HoverTypewriterProps {
  text: string;
  className?: string;
  speed?: number;
}

const HoverTypewriter: React.FC<HoverTypewriterProps> = ({ text, className = "", speed = 30 }) => {
  const [displayText, setDisplayText] = useState(text);
  const [isTyping, setIsTyping] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const handleMouseEnter = () => {
    if (isTyping) return;
    setIsTyping(true);
    setDisplayText("");
    
    let currentIndex = 0;
    
    // Clear any existing interval
    if (intervalRef.current) clearInterval(intervalRef.current);

    intervalRef.current = setInterval(() => {
      if (currentIndex <= text.length) {
        setDisplayText(text.substring(0, currentIndex));
        currentIndex++;
      } else {
        if (intervalRef.current) clearInterval(intervalRef.current);
        setIsTyping(false);
      }
    }, speed);
  };

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  return (
    <span 
      className={`inline-flex items-center cursor-default ${className}`}
      onMouseEnter={handleMouseEnter}
    >
      {displayText}
      <span className={`text-indigo-500 ml-0.5 inline-block w-[0.5em] ${isTyping ? 'opacity-100 animate-pulse' : 'opacity-0'} transition-opacity`}>_</span>
    </span>
  );
};

export default HoverTypewriter;