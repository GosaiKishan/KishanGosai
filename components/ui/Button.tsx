import React, { ButtonHTMLAttributes } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
}

const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  className = '', 
  ...props 
}) => {
  // Neo-Brutalist Base Styles: 2px border, sharp corners or slight rounding, transition on transform/shadow
  const baseStyles = "inline-flex items-center justify-center font-bold transition-all duration-200 focus:outline-none border-2 border-black active:translate-x-[2px] active:translate-y-[2px] active:shadow-none";
  
  const variants = {
    // Primary: White bg, Black text, Hard Black Shadow
    primary: "bg-white text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:bg-gray-50",
    // Secondary: Black bg, White text, Grey Shadow
    secondary: "bg-black text-white shadow-[4px_4px_0px_0px_#94a3b8] hover:bg-gray-900",
    // Outline: Transparent, Black text
    outline: "bg-transparent text-black border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:bg-black hover:text-white",
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;