
import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

interface TerminalLine {
  id: string;
  type: 'input' | 'output' | 'success' | 'warning' | 'info';
  content: string;
}

interface HeroTerminalProps {
  onNavigate?: (section: string) => void;
}

const TypewriterText = ({ text, speed = 10 }: { text: string; speed?: number }) => {
  const [displayed, setDisplayed] = useState('');

  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      if (index < text.length) {
        setDisplayed((prev) => text.slice(0, index + 1));
        index++;
      } else {
        clearInterval(timer);
      }
    }, speed);

    return () => clearInterval(timer);
  }, [text, speed]);

  return <span className="whitespace-pre-wrap">{displayed}</span>;
};

const HeroTerminal: React.FC<HeroTerminalProps> = ({ onNavigate }) => {
  const [lines, setLines] = useState<TerminalLine[]>([]);
  const [input, setInput] = useState('');
  const [suggestion, setSuggestion] = useState('');
  const [isReady, setIsReady] = useState(false);
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const COMMANDS = [
    { cmd: 'help', desc: 'Show available commands' },
    { cmd: 'clear', desc: 'Clear terminal screen' },
    { cmd: 'ls', desc: 'List sections' },
    { cmd: 'cd', desc: 'Navigate: cd [section]' },
    { cmd: 'about', desc: 'Go to About Me' },
    { cmd: 'projects', desc: 'View Projects' },
    { cmd: 'skills', desc: 'Technical Competencies' },
    { cmd: 'experience', desc: 'View Experience' },
    { cmd: 'education', desc: 'View Education' },
    { cmd: 'contact', desc: 'Contact page' },
    { cmd: 'whoami', desc: 'Display current user' },
    { cmd: 'date', desc: 'Show system date' },
    { cmd: 'github', desc: 'Open GitHub profile' },
  ];

  useEffect(() => {
    const sequence: { text: string; type: TerminalLine['type']; delay: number }[] = [
      { text: 'load_profile --user "kishan"', type: "input", delay: 800 },
      { text: "Initializing system...", type: "info", delay: 1400 },
      { text: "", type: "output", delay: 1500 },
      { text: "[ OK ] Creative_Developer.js", type: "success", delay: 1800 },
      { text: "[ OK ] Generative_AI_Specialist.gen", type: "success", delay: 2000 },
      { text: "[ OK ] AI_Enthusiast.py", type: "success", delay: 2200 },
      { text: "[ OK ] Prompt_Engineer.ai", type: "success", delay: 2400 },
      { text: "[ OK ] Full_Stack_Developer.react", type: "success", delay: 2600 },
      { text: "", type: "output", delay: 2800 },
      { text: "run portfolio --version 2.0", type: "input", delay: 3400 },
      { text: "", type: "output", delay: 3600 },
      { text: "Compiling assets...", type: "info", delay: 4000 },
      { text: "Optimizing performance...", type: "info", delay: 4300 },
      { text: "Deploying interface...", type: "info", delay: 4600 },
      { text: "", type: "output", delay: 4800 },
      { text: "✔ System online", type: "success", delay: 5100 },
      { text: "✔ No errors detected", type: "success", delay: 5300 },
      { text: "", type: "output", delay: 5500 },
      { text: "Ready for interaction. Type 'help' for commands.", type: "output", delay: 5700 },
    ];

    let timeouts: ReturnType<typeof setTimeout>[] = [];

    sequence.forEach(({ text, type, delay }) => {
      const timeout = setTimeout(() => {
        setLines(prev => [
          ...prev, 
          { id: Math.random().toString(36).substr(2, 9), type, content: text }
        ]);
      }, delay);
      timeouts.push(timeout);
    });

    const readyTimeout = setTimeout(() => {
        setIsReady(true);
        setTimeout(() => inputRef.current?.focus(), 100);
    }, 6000);
    timeouts.push(readyTimeout);

    return () => timeouts.forEach(clearTimeout);
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [lines, input, isReady]);

  // Autocomplete suggestion logic
  useEffect(() => {
    if (!input.trim()) {
        setSuggestion('');
        return;
    }
    const match = COMMANDS.find(c => c.cmd.startsWith(input.toLowerCase()));
    if (match && match.cmd.length > input.length) {
        setSuggestion(match.cmd.slice(input.length));
    } else {
        setSuggestion('');
    }
  }, [input]);

  const handleCommand = (cmd: string) => {
    const rawInput = cmd.trim();
    const parts = rawInput.toLowerCase().split(' ');
    const command = parts[0];
    const args = parts.slice(1).join(' ');
    
    switch (command) {
        case 'help':
            const maxCmdLen = Math.max(...COMMANDS.map(c => c.cmd.length));
            return COMMANDS.map(c => `${c.cmd.padEnd(maxCmdLen + 4)} ${c.desc}`).join('\n');
        case 'clear':
            setLines([]);
            return null;
        case 'whoami':
            return "guest@portfolio-v2";
        case 'date':
            return new Date().toLocaleString();
        case 'ls':
            return "about/   projects/   skills/   experience/   education/   contact/";
        case 'cd':
            if (!args) return "Usage: cd [section]";
            const target = args.replace('/', '');
            if (['about', 'projects', 'skills', 'experience', 'education', 'contact'].includes(target)) {
                if (onNavigate) {
                    setTimeout(() => onNavigate(target), 500);
                    return `Navigating to ${target}...`;
                }
                return "Navigation module not connected.";
            }
            return `bash: cd: ${args}: No such directory`;
        case 'github':
            window.open('https://github.com', '_blank');
            return "Opening GitHub profile...";
        case 'about':
        case 'projects':
        case 'skills':
        case 'experience':
        case 'education':
        case 'contact':
            if (onNavigate) {
                setTimeout(() => onNavigate(command), 500);
                return `Executing ${command}...`;
            }
            return `Navigation module not connected.`;
        default:
            return `Command not found: ${command}. Type 'help' for available commands.`;
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
        if (!input.trim()) return;
        
        const newLines: TerminalLine[] = [...lines, { id: Date.now().toString(), type: 'input', content: input }];
        setLines(newLines);
        setHistory(prev => [input, ...prev]);
        setHistoryIndex(-1);
        
        const response = handleCommand(input);
        
        if (response !== null) {
             setLines(prev => [...prev, { id: (Date.now() + 1).toString(), type: 'output', content: response }]);
        }
        
        setInput('');
    } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (historyIndex < history.length - 1) {
            const newIndex = historyIndex + 1;
            setHistoryIndex(newIndex);
            setInput(history[newIndex]);
        }
    } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (historyIndex > 0) {
            const newIndex = historyIndex - 1;
            setHistoryIndex(newIndex);
            setInput(history[newIndex]);
        } else {
            setHistoryIndex(-1);
            setInput('');
        }
    } else if (e.key === 'Tab' || e.key === 'ArrowRight') {
        if (suggestion) {
            e.preventDefault();
            setInput(input + suggestion);
        }
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.5 }}
      className="w-full max-w-2xl aspect-square md:aspect-[4/3] bg-white rounded-xl overflow-hidden border-[3px] border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] md:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] flex flex-col relative z-10"
      onClick={() => inputRef.current?.focus()}
    >
      {/* Terminal Header */}
      <div className="relative z-20 bg-white px-4 py-3 flex items-center border-b-[3px] border-black">
        <div className="flex gap-2.5">
            <div className="w-3.5 h-3.5 rounded-full border-2 border-black bg-[#ff5f57] hover:bg-[#ff3b30] hover:scale-125 transition-all duration-200 cursor-pointer" />
            <div className="w-3.5 h-3.5 rounded-full border-2 border-black bg-[#febc2e] hover:bg-[#ffa500] hover:scale-125 transition-all duration-200 cursor-pointer" />
            <div className="w-3.5 h-3.5 rounded-full border-2 border-black bg-[#28c840] hover:bg-[#20a830] hover:scale-125 transition-all duration-200 cursor-pointer" />
        </div>
        <div className="flex-1 text-center pr-12">
            <div className="inline-block text-base md:text-lg font-bold text-black font-sans">
                Terminal
            </div>
        </div>
      </div>

      {/* Content Area */}
      <div 
        ref={scrollRef}
        className="relative flex-1 p-6 font-mono text-sm overflow-y-auto z-20 scrollbar-hide bg-transparent"
        style={{ scrollBehavior: 'smooth' }}
      >
        <div className="space-y-1">
          {lines.map((line) => (
            <div key={line.id} className={`${line.content === "" ? "h-3" : "min-h-[1.5em]"} flex gap-3 leading-relaxed break-words`}>
               {line.content !== "" && (
                 <span className={`text-black font-bold shrink-0 select-none ${line.type === 'input' ? 'opacity-100' : 'opacity-0'}`}>{'>'}</span>
               )}
               
               {line.content !== "" && (
               <span className={`
                 ${line.type === 'input' ? 'text-black font-bold' : ''}
                 ${line.type === 'output' ? 'text-gray-700' : ''}
                 ${line.type === 'success' ? 'text-black font-bold' : ''}
                 ${line.type === 'info' ? 'text-gray-500' : ''}
                 ${line.type === 'warning' ? 'text-red-600 font-bold' : ''}
               `}>
                 <TypewriterText text={line.content} speed={2} />
               </span>
               )}
            </div>
          ))}
          
          {/* Active Input Line */}
          {isReady ? (
             <div className="flex gap-3 min-h-[1.5em] items-center relative">
               <span className="text-black font-bold shrink-0 select-none">{'>'}</span>
               <span className="text-black font-bold relative z-10 break-all">
                  {input}
                  <span className="text-gray-400 opacity-50">{suggestion}</span>
                  <span className="inline-block w-2.5 h-5 bg-black ml-0.5 align-middle animate-pulse" />
               </span>
               <input
                 ref={inputRef}
                 type="text"
                 value={input}
                 onChange={(e) => setInput(e.target.value)}
                 onKeyDown={handleKeyDown}
                 className="absolute inset-0 opacity-0 cursor-text h-full w-full z-20"
                 autoFocus
                 autoComplete="off"
                 spellCheck="false"
               />
             </div>
          ) : (
            // Loading Cursor
            <div className="flex gap-3 items-center min-h-[1.5em]">
                <span className="text-black font-bold shrink-0">{'>'}</span>
                <span className="w-2.5 h-5 bg-black block animate-pulse"></span>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default HeroTerminal;
