import React, { useEffect, useRef, useState } from 'react';

const CHARS = "-_~`!@#$%^&*()+=[]{}|;:,.<>?/";

interface ScrambleTextProps {
  text: string;
  className?: string;
  hover?: boolean;
  autoStart?: boolean;
}

const ScrambleText: React.FC<ScrambleTextProps> = ({ 
  text, 
  className = "", 
  hover = true,
  autoStart = false
}) => {
  const [displayText, setDisplayText] = useState(text);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const [isScrambling, setIsScrambling] = useState(false);

  const startScramble = () => {
    if (isScrambling) return;
    setIsScrambling(true);

    let iteration = 0;
    if (intervalRef.current) clearInterval(intervalRef.current);

    intervalRef.current = setInterval(() => {
      setDisplayText(() => 
        text
          .split("")
          .map((letter, index) => {
            if (index < iteration) {
              return text[index];
            }
            return CHARS[Math.floor(Math.random() * CHARS.length)];
          })
          .join("")
      );

      if (iteration >= text.length) {
        if (intervalRef.current) clearInterval(intervalRef.current);
        setIsScrambling(false);
      }
      
      iteration += 1 / 3;
    }, 30);
  };

  useEffect(() => {
    if (autoStart) {
      startScramble();
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  return (
    <span 
      className={`inline-block cursor-default ${className}`} 
      onMouseEnter={hover ? startScramble : undefined}
    >
      {displayText}
    </span>
  );
};

export default ScrambleText;