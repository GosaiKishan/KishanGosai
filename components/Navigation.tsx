
import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { NAV_LINKS } from '../constants';
import HamburgerIcon from './ui/HamburgerIcon';

interface NavigationProps {
  activeSection: string;
  onNavigate: (section: string) => void;
}

const Navigation: React.FC<NavigationProps> = ({ activeSection, onNavigate }) => {
  const [isOpen, setIsOpen] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleMouseEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setIsOpen(true);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setIsOpen(false);
    }, 300); // Small delay to prevent flickering
  };

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div 
      className="fixed top-0 right-0 z-[100] h-full pointer-events-none"
      onMouseLeave={handleMouseLeave}
    >
      {/* Icon Trigger - Moved to Right to avoid overlap with left-aligned text */}
      <div 
        className="pointer-events-auto p-6 md:p-10"
        onMouseEnter={handleMouseEnter}
      >
        <button
          onClick={toggleMenu}
          className="group bg-white border-[3px] border-black p-4 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[12px_12px_0px_0px_rgba(99,102,241,0.4)] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all duration-300 flex items-center justify-center relative z-[110]"
          aria-label="Toggle Navigation Menu"
        >
          <HamburgerIcon isOpen={isOpen} size="32px" />
        </button>
      </div>

      {/* Vertical Sidebar Navigation - Anchored to Right */}
      <AnimatePresence>
        {isOpen && (
          <motion.nav
            initial={{ x: '100%', opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: '100%', opacity: 0 }}
            transition={{ type: 'spring', damping: 30, stiffness: 250 }}
            onMouseEnter={handleMouseEnter}
            className="pointer-events-auto absolute top-0 right-0 w-72 md:w-80 h-fit bg-white border-l-[5px] border-b-[5px] border-black shadow-[-15px_15px_0px_0px_rgba(0,0,0,0.1)] flex flex-col pt-32 pb-8 overflow-hidden"
          >
            {/* Nav Links List */}
            <div className="flex flex-col">
              {NAV_LINKS.map((link, i) => {
                const isActive = activeSection === link.id;

                return (
                  <motion.button
                    key={link.id}
                    initial={{ x: 30, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: i * 0.05 + 0.1 }}
                    onClick={() => {
                      onNavigate(link.id);
                      setIsOpen(false);
                    }}
                    className={`relative group px-10 py-3 text-right border-r-[10px] transition-all duration-300 overflow-hidden
                      ${isActive 
                        ? 'border-indigo-600 bg-indigo-50/30' 
                        : 'border-transparent hover:border-black hover:bg-gray-50'
                      }`}
                  >
                    <span className={`text-xl md:text-2xl font-black uppercase tracking-tighter relative z-10 transition-colors duration-300
                      ${isActive ? 'text-black' : 'text-gray-300 group-hover:text-black'}
                    `}>
                      {link.name}
                    </span>
                    
                    {/* Visual Numbering - Moved to Left of text for right-alignment layout */}
                    <span className="absolute left-10 top-1/2 -translate-y-1/2 font-mono text-[10px] font-bold text-gray-200 group-hover:text-indigo-200 transition-colors">
                      0{i + 1}
                    </span>
                    
                    {/* Animated block background for hover */}
                    <motion.div 
                      className="absolute inset-0 bg-indigo-50 -z-0 translate-x-[101%] group-hover:translate-x-0 transition-transform duration-400 ease-out"
                    />
                  </motion.button>
                );
              })}
            </div>

            {/* Sidebar Footer Info */}
            <div className="mt-4 px-10 text-right">
               <div className="h-[2px] w-full bg-black/10 mb-4" />
              <div className="text-[9px] font-mono font-bold text-gray-400 uppercase tracking-[0.2em] leading-loose">
                SYSTEM_v2.0<br/>
                KISHAN_GOSAI<br/>
                STATUS: <span className="text-emerald-500">ACTIVE</span>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>

      {/* Backdrop */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-black/5 backdrop-blur-[2px] -z-10 pointer-events-auto"
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default Navigation;
