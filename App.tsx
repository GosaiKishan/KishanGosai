
import React, { useState, useEffect, useRef, lazy, Suspense } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
// FIX: Imported the `Database` icon from `lucide-react` to resolve a 'Cannot find name' error.
import { Github, Linkedin, Download, Briefcase, Mail, ExternalLink, ArrowRight, Award, Phone, Layers, ChevronLeft, ChevronRight, Cloud, Users, Terminal, Sparkles, Zap, FileText, Database } from 'lucide-react';
import { Canvas } from '@react-three/fiber';
import Navigation from './components/Navigation';
import Assistant from './components/Chat/Assistant';
import Button from './components/ui/Button';
import Typewriter from './components/ui/Typewriter';
import ScrambleText from './components/ui/ScrambleText';
import HeroTerminal from './components/HeroTerminal';
import Scene3D from './components/Visuals/Scene3D';
import { PROJECTS, EXPERIENCES, EDUCATION, PORTFOLIO_OWNER, CERTIFICATIONS, NAV_LINKS } from './constants';

const CyberCore = lazy(() => import('./components/Visuals/CyberCore'));

const gradientTextClass = "text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600";

const NextSectionButton = ({ onClick }: { onClick: () => void }) => (
  <motion.button
    initial={{ opacity: 0, scale: 0.5 }}
    animate={{ opacity: 1, scale: 1 }}
    whileHover={{ scale: 1.1, rotate: 5 }}
    whileTap={{ scale: 0.9 }}
    onClick={onClick}
    className="fixed bottom-6 right-6 md:bottom-10 md:right-10 z-[60] w-16 h-16 md:w-20 md:h-20 rounded-full border-[4px] border-black bg-white shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-[4px] hover:translate-y-[4px] transition-all flex items-center justify-center group"
    aria-label="Next Section"
  >
    <ArrowRight className="w-8 h-8 md:w-10 md:h-10 text-black group-hover:translate-x-1 transition-transform duration-300" strokeWidth={3} />
  </motion.button>
);

const StaticSkillCard: React.FC<{ title: string; icon: React.ReactNode; skills: string[]; delay: number }> = ({ title, icon, skills, delay }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50, scale: 0.9 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ 
        delay: delay * 0.1, 
        duration: 0.5, 
        type: "spring", 
        stiffness: 100, 
        damping: 15 
      }}
      whileHover={{ 
        scale: 1.02,
        rotate: 0.5,
        transition: { duration: 0.2 }
      }}
      className="bg-white border-[3px] border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] flex flex-col h-full group hover:shadow-[12px_12px_0px_0px_rgba(79,70,229,1)] hover:-translate-y-1 hover:-translate-x-1 transition-all duration-300 relative overflow-hidden"
    >
      <motion.div 
        className="absolute inset-0 border-[3px] border-indigo-500 z-50 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        animate={{ 
          boxShadow: [
            "inset 0 0 0px rgba(79, 70, 229, 0), 0 0 0px rgba(79, 70, 229, 0)",
            "inset 0 0 10px rgba(79, 70, 229, 0.4), 0 0 15px rgba(79, 70, 229, 0.4)",
            "inset 0 0 0px rgba(79, 70, 229, 0), 0 0 0px rgba(79, 70, 229, 0)"
          ]
        }}
        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
      />

      <div className="bg-black text-white px-4 py-2 flex items-center justify-between border-b-[3px] border-black relative z-10 transition-colors duration-300 group-hover:bg-indigo-950">
        <div className="flex items-center gap-2">
          <motion.div
            animate={ { rotate: [0, 10, -10, 0] } }
            transition={ { repeat: Infinity, duration: 2, ease: "easeInOut" } }
          >
            {React.cloneElement(icon as React.ReactElement<any>, { size: 16, className: "text-white" })}
          </motion.div>
          <span className="text-[10px] font-black uppercase tracking-widest truncate">{title}</span>
        </div>
        <div className="flex gap-1.5">
          <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1.5, delay: 0 }} className="w-2 h-2 rounded-full bg-red-500 border border-black" />
          <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1.5, delay: 0.5 }} className="w-2 h-2 rounded-full bg-yellow-400 border border-black" />
          <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1.5, delay: 1 }} className="w-2 h-2 rounded-full bg-green-500 border border-black" />
        </div>
      </div>

      <div className="p-6 flex-1 flex flex-col bg-dots relative z-10">
        <h3 className="text-xl font-black uppercase tracking-tighter mb-5 leading-tight text-black flex items-center gap-3 group-hover:text-indigo-600 transition-colors">
          <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 1.5 }}>
            <Zap size={22} className="text-indigo-600 fill-indigo-600" />
          </motion.div>
          {title}
        </h3>
        
        <div className="flex flex-wrap gap-3">
          {skills.map((skill, idx) => (
            <motion.span
              key={idx}
              whileHover={{ 
                scale: 1.1, 
                rotate: -2,
                backgroundColor: "#000",
                color: "#fff",
                transition: { duration: 0.1 }
              }}
              className="px-4 py-2 bg-white border-2 border-black text-sm md:text-base font-bold text-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] group-hover:shadow-[4px_4px_0px_0px_rgba(79,70,229,0.5)] transition-all cursor-default"
            >
              {skill}
            </motion.span>
          ))}
        </div>
      </div>
      
      <div className="px-4 py-2 border-t-2 border-black/5 flex justify-between items-center opacity-30 group-hover:opacity-60 transition-opacity relative z-10">
        <div className="h-1 w-12 bg-black rounded-full" />
        <span className="text-[8px] font-mono font-black">STK_L_0{Math.floor(delay * 10)}</span>
      </div>
    </motion.div>
  );
};

function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [isLoading, setIsLoading] = useState(true);
  const [hasLoadedOnce, setHasLoadedOnce] = useState(false);
  const [projectIndex, setProjectIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const scrollRef = useRef<HTMLDivElement>(null);
  
  const handleNavigate = (section: string) => {
    setActiveSection(section);
    // Smooth reset to top of window
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    // Intercept all anchor link clicks for smooth scrolling between sections
    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const anchor = target.closest('a');
      if (anchor && anchor.hash && anchor.hash.startsWith('#')) {
        const sectionId = anchor.hash.substring(1);
        // Check if the link matches one of our defined sections
        const matchingLink = NAV_LINKS.find(link => link.id === sectionId);
        if (matchingLink) {
          e.preventDefault();
          handleNavigate(sectionId);
        }
      }
    };

    window.addEventListener('click', handleAnchorClick);
    return () => window.removeEventListener('click', handleAnchorClick);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
      setTimeout(() => setHasLoadedOnce(true), 100);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  const pageVariants = {
    initial: (isFirstEntrance: boolean) => ({
      opacity: 0,
      scale: isFirstEntrance ? 1 : 0.8,
      rotateX: isFirstEntrance ? 0 : 45,
      rotateY: isFirstEntrance ? 0 : -45,
      rotateZ: isFirstEntrance ? 0 : 10,
      x: isFirstEntrance ? 0 : 200,
      y: isFirstEntrance ? 0 : 200,
      transformOrigin: "bottom right",
      zIndex: 0
    }),
    animate: { 
      opacity: 1, 
      scale: 1,
      rotateX: 0,
      rotateY: 0,
      rotateZ: 0,
      x: 0,
      y: 0,
      zIndex: 1,
      transition: {
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1] as any,
        opacity: { duration: 0.3 }
      }
    },
    exit: { 
      opacity: 0, 
      scale: 0.8,
      rotateX: -45,
      rotateY: 45,
      rotateZ: -10,
      x: -200,
      y: -200,
      zIndex: 0,
      transformOrigin: "bottom right",
      transition: {
        duration: 0.7,
        ease: [0.32, 0, 0.67, 0] as any,
        opacity: { duration: 0.3 }
      }
    }
  };

  const paginate = (newDirection: number) => {
    setDirection(newDirection);
    setProjectIndex((prev) => (prev + newDirection + PROJECTS.length) % PROJECTS.length);
  };

  const slideVariants = {
    enter: (direction: number) => ({ x: direction > 0 ? 300 : -300, opacity: 0, scale: 0.9 }),
    center: { zIndex: 1, x: 0, opacity: 1, scale: 1 },
    exit: (direction: number) => ({ zIndex: 0, x: direction < 0 ? 300 : -300, opacity: 0, scale: 0.9 })
  };

  const skillCategories = [
    {
      title: "Languages & Core",
      icon: <Terminal />,
      skills: ["Java", "Python (Automation, AI)", "JavaScript (ES6+)", "TypeScript", "HTML5", "CSS3", "SQL", "PHP (Foundational)"]
    },
    {
      title: "Full Stack Development",
      icon: <Layers />,
      skills: ["React.js", "Node.js", "Express.js", "Next.js", "Tailwind CSS", "Bootstrap", "RESTful APIs", "Git & GitHub"]
    },
    {
      title: "AI & Intelligent Systems",
      icon: <Sparkles />,
      skills: ["Prompt Engineering", "Generative AI", "LLM-based workflows", "Pandas", "NumPy", "ML Fundamentals", "Responsible AI", "RAG Architecture", "OpenAI", "Gemini APIs"]
    },
    {
      title: "Databases & Storage",
      icon: <Database />,
      skills: ["PostgreSQL", "MySQL", "MongoDB", "Firebase"]
    },
    {
      title: "Cloud, DevOps & Platforms",
      icon: <Cloud />,
      skills: ["Microsoft Azure (AZ-900)", "Oracle Cloud (OCI)", "Vercel", "Docker", "Postman", "Agile / Scrum"]
    },
    {
      title: "Tools & Enterprise",
      icon: <Briefcase />,
      skills: ["GitHub", "Microsoft Office Suite", "IT Support Principles"]
    },
    {
      title: "Professional & Soft Skills",
      icon: <Users />,
      skills: ["Problem Solving", "Technical Communication", "Agile Collaboration", "Project Management", "High Adaptability", "Continuous Learning", "Fast Learner"]
    }
  ];

  return (
    <>
      <AnimatePresence mode="wait">
        {isLoading && (
          <motion.div
            key="loader"
            className="fixed inset-0 z-[100] flex items-center justify-center bg-white"
            exit={{ opacity: 0, transition: { duration: 0.3 } }}
          >
             <div className="loader"></div>
          </motion.div>
        )}
      </AnimatePresence>

      {!isLoading && (
        <div className="h-[100dvh] w-screen font-sans overflow-hidden flex flex-col relative bg-white">
          
          <Scene3D />

          <Navigation activeSection={activeSection} onNavigate={handleNavigate} />
          
          <main className="flex-1 relative z-10 w-full flex flex-col min-h-0 [perspective:2500px]">
            <AnimatePresence mode="wait" custom={!hasLoadedOnce}>
              
              {activeSection === 'home' && (
                <motion.div key="home" variants={pageVariants} custom={!hasLoadedOnce} initial="initial" animate="animate" exit="exit" className="flex-1 flex flex-col lg:flex-row items-center justify-center relative h-full overflow-hidden container mx-auto px-6 md:px-12 pt-28 md:pt-0 [backface-visibility:hidden]">
                  <div className="flex-1 text-left w-full lg:pr-12 mt-12 lg:mt-0 pointer-events-none flex flex-col justify-center min-h-[50vh] lg:min-h-0 relative z-10">
                    <div className="pointer-events-auto bg-white/40 backdrop-blur-sm p-6 rounded-2xl lg:bg-transparent lg:p-0">
                      <h1 className="fluid-text-h1 font-bold tracking-tighter text-black mb-4 md:mb-6">
                        <ScrambleText text="Hello," autoStart /> <br/>
                        <ScrambleText text="I'm" autoStart /> <ScrambleText text={`${PORTFOLIO_OWNER}.`} autoStart />
                      </h1>
                      <div className="fluid-text-h4 font-black mb-6 md:mb-8 font-mono tracking-tight">
                        <span className="text-black">I'm a </span>
                        <Typewriter words={["Full Stack Developer.", "Generative AI Specialist.", "AI Enthusiast.", "Problem Solver.", "Prompt Engineer."]} className={gradientTextClass} />
                      </div>
                      <p className="fluid-text-xl text-black font-medium mb-8 md:mb-10 max-w-xl leading-relaxed">
                        Bachelor of Commerce in Information and Technology Management Graduate | Digital Associate | Johannesburg
                      </p>
                      <div className="flex flex-col sm:flex-row gap-4 mb-8 lg:mb-0">
                        <Button variant="outline" onClick={() => handleNavigate('about')}>About Me</Button>
                        <Button variant="primary" onClick={() => handleNavigate('projects')}>View Projects</Button>
                        <Button variant="secondary" onClick={() => handleNavigate('contact')}>Contact Me</Button>
                      </div>
                    </div>
                  </div>
                  <div className="relative w-full max-w-2xl lg:absolute lg:right-16 lg:top-1/2 lg:-translate-y-1/2 z-20 pointer-events-auto mt-4 mb-12 lg:my-0">
                     <div className="transform rotate-0 lg:rotate-2 hover:rotate-0 transition-transform duration-500 ease-out origin-center hover:scale-[1.02]">
                        <HeroTerminal onNavigate={handleNavigate} />
                     </div>
                  </div>
                </motion.div>
              )}

              {activeSection === 'about' && (
                <motion.div key="about" variants={pageVariants} custom={!hasLoadedOnce} initial="initial" animate="animate" exit="exit" className="flex-1 w-full h-full flex items-center justify-center relative overflow-hidden container mx-auto [backface-visibility:hidden]">
                    <div className="flex flex-col items-center w-full h-full gap-8 lg:gap-12 overflow-y-auto scroll-smooth scrollbar-hide relative z-10 pb-20 pt-20 px-4 md:px-12">
                        <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.8, ease: "easeOut" }} className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
                          <div className="lg:col-span-7 bg-white border-2 border-black p-8 md:p-14 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] md:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] flex flex-col">
                            <h2 className="fluid-text-h2 font-bold text-black uppercase tracking-tighter mb-8 border-b-2 border-black pb-4 flex items-center gap-4">About Me</h2>
                            <div className="prose prose-lg text-black font-medium fluid-text-lg leading-relaxed flex-1 space-y-6">
                              <p>I’m Kishan Gosai, a Cum Laude BCom graduate and creative developer dedicated to pioneering the intersection of human-centric design and AI innovation.</p>
                              <p>My journey is defined by a relentless curiosity for Large Language Models and Machine Learning. I specialize in crafting robust, automated pipelines using Python and building fluid, interactive user experiences with React.</p>
                              <p>I believe technology is a bridge to solve complex real-world challenges efficiently and ethically.</p>
                            </div>
                            <div className="mt-12">
                              <motion.a href="https://drive.google.com/file/d/1_u6IodzpA_GXWRsfkHWUdnvcpT7A6wvc/view?usp=drive_link" target="_blank" rel="noopener noreferrer" className="inline-block group w-full sm:w-auto" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                                <Button variant="primary" className="relative gap-3 uppercase tracking-tighter text-xl px-10 py-6 overflow-hidden group/btn min-w-[320px] w-full border-[3px]">
                                   <motion.div className="absolute inset-0 bg-indigo-600 -z-0 translate-y-full group-hover:translate-y-0 transition-transform duration-400 ease-out"/>
                                   <span className="relative z-10 flex items-center justify-center gap-4 group-hover:text-white transition-colors duration-300 font-black">
                                     <Download className="w-8 h-8" />
                                     Download My Resume
                                   </span>
                                </Button>
                              </motion.a>
                            </div>
                          </div>
                          <div className="lg:col-span-5 flex flex-col gap-8">
                             <motion.div initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }} className="bg-[#fde047] border-2 border-black p-8 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] md:shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] rotate-[-1deg] transition-all cursor-default">
                                <div className="relative z-10">
                                    <h3 className="text-2xl font-black uppercase tracking-tighter mb-4 flex items-center justify-between">Mission <motion.div animate={{ x: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.5 }} className="text-black"><ArrowRight size={28} strokeWidth={3} /></motion.div></h3>
                                    <p className="font-bold text-xl leading-snug text-black/80">To deliver high-impact digital products that integrate responsible AI into everyday business processes.</p>
                                </div>
                             </motion.div>
                             <motion.div initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.4 }} className="bg-white border-2 border-black p-8 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] md:shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] rotate-[2deg] flex-1 flex flex-col justify-center group cursor-default overflow-hidden relative">
                                <div className="absolute inset-0 bg-indigo-600 -z-0 translate-y-full group-hover:translate-y-0 transition-transform duration-400 ease-out pointer-events-none" />
                                <div className="relative z-10 p-2">
                                    <h3 className="text-2xl font-black uppercase tracking-tighter mb-4 group-hover:text-white transition-colors duration-300">Philosophy</h3>
                                    <p className="font-bold text-2xl leading-tight text-black group-hover:text-white transition-colors duration-300 italic">"Technology is at its best when it solves real-world problems with elegance and responsibility."</p>
                                </div>
                             </motion.div>
                             <motion.div className="flex flex-col items-center justify-center p-6 border-2 border-black bg-gray-50/50 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
                                <div className="battery-charging-loader mb-3"></div>
                                <div className="font-mono text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 animate-pulse">Optimizing Potential...</div>
                             </motion.div>
                          </div>
                        </motion.div>
                    </div>
                    <NextSectionButton onClick={() => handleNavigate('skills')} />
                </motion.div>
              )}

              {activeSection === 'skills' && (
                <motion.div key="skills" variants={pageVariants} custom={!hasLoadedOnce} initial="initial" animate="animate" exit="exit" className="flex-1 h-full pt-14 md:pt-16 pb-12 flex flex-col container mx-auto px-6 md:px-12 overflow-hidden [backface-visibility:hidden] relative">
                   <div className="flex flex-col mb-10 shrink-0 relative">
                      <div className="flex items-end gap-2 md:gap-4 mb-4">
                        <div className="glitch-heading bg-white px-2 border-2 border-black" data-text="Technical Competencies">
                          <h2 className="fluid-text-h2 font-black text-black uppercase tracking-tighter">Technical Competencies</h2>
                        </div>
                        <div className="h-2 w-2 md:h-6 md:w-6 bg-black animate-pulse mb-1 md:mb-3"></div>
                      </div>
                      <div className="flex flex-col md:flex-row md:items-center gap-6">
                        <div className="px-4 py-1.5 bg-black text-white font-mono text-xs font-black uppercase tracking-widest inline-block self-start">Section_02 // core_engine.sys</div>
                        <p className="fluid-text-xl font-medium text-gray-700 max-w-3xl leading-[1.3]">An overview of my technical skill set, focused on building scalable, intelligent, and production-ready solutions.</p>
                      </div>
                   </div>
                   
                   <div ref={scrollRef} className="flex-1 overflow-y-auto scroll-smooth custom-scrollbar pr-4 md:pr-8 pb-32">
                      <div className="max-w-7xl mx-auto space-y-12">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
                          {skillCategories.slice(0, 3).map((cat, i) => (
                            <StaticSkillCard key={cat.title} title={cat.title} icon={cat.icon} skills={cat.skills} delay={i} />
                          ))}
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 md:gap-12 lg:max-w-6xl lg:mx-auto">
                          {skillCategories.slice(3, 7).map((cat, i) => (
                            <StaticSkillCard key={cat.title} title={cat.title} icon={cat.icon} skills={cat.skills} delay={3 + i} />
                          ))}
                        </div>
                        
                        <div className="pt-20 pb-10 flex justify-center opacity-20 select-none">
                           <span className="font-mono text-xs font-black uppercase tracking-[1em]">End_Of_Competency_List</span>
                        </div>
                      </div>
                   </div>
                   <NextSectionButton onClick={() => handleNavigate('experience')} />
                </motion.div>
              )}

              {activeSection === 'experience' && (
                <motion.div key="experience" variants={pageVariants} custom={!hasLoadedOnce} initial="initial" animate="animate" exit="exit" className="flex-1 h-full pt-16 pb-12 flex flex-col container mx-auto px-6 md:px-12 [backface-visibility:hidden]">
                   <div className="flex items-end gap-2 md:gap-4 mb-8 md:mb-12">
                      <h2 className="fluid-text-h2 font-black text-black leading-none bg-white px-2 border-2 border-black uppercase tracking-tighter">Experience</h2>
                      <div className="h-2 w-2 md:h-6 md:w-6 bg-black animate-pulse mb-1 md:mb-3"></div>
                   </div>
                   <div className="flex-1 pr-4 pb-16 space-y-12 md:pb-24 overflow-y-auto scroll-smooth scrollbar-hide">
                      {EXPERIENCES.map((exp) => (
                       <div key={exp.id} className="group/card relative border-[3px] border-black bg-white shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] md:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] md:hover:shadow-[18px_18px_0px_0px_rgba(0,0,0,1)] transition-all duration-300 mb-12">
                          <div className="bg-black text-white border-b-[3px] border-black p-4 px-8 font-mono font-bold flex flex-col md:flex-row md:items-center justify-between gap-4">
                            <span className="text-sm md:text-lg opacity-80 uppercase tracking-widest">WORK_LOG.sys // profile_0{exp.id}</span>
                            <span className="fluid-text-h3 tracking-tighter uppercase font-black leading-none">{exp.period}</span>
                          </div>
                          <div className="p-8 md:p-14">
                             <div className="flex flex-col md:flex-row md:items-start justify-between gap-8 mb-10">
                               <h4 className="fluid-text-h3 font-black text-black tracking-tighter leading-tight max-w-2xl">{exp.role}</h4>
                               <span className="fluid-text-xl font-black uppercase tracking-widest border-[3px] border-black px-6 py-3 bg-[#fde047] text-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] shrink-0 self-start">{exp.company}</span>
                             </div>
                             <div className="h-1 w-full bg-black/5 mb-10" />
                             {Array.isArray(exp.description) ? (
                                <ul className="space-y-4">{exp.description.map((item, i) => (<li key={i} className="flex items-start gap-4 fluid-text-lg font-medium text-black leading-relaxed group/item"><span className="mt-1.5 md:mt-2 w-2.5 h-2.5 bg-black shrink-0 group-hover/item:scale-125 transition-transform"></span><span>{item}</span></li>))}</ul>
                             ) : (<p className="text-black fluid-text-lg font-medium leading-relaxed">{exp.description}</p>)}
                          </div>
                       </div>
                      ))}
                   </div>
                   <NextSectionButton onClick={() => handleNavigate('education')} />
                </motion.div>
              )}

              {activeSection === 'education' && (
                 <motion.div key="education" variants={pageVariants} custom={!hasLoadedOnce} initial="initial" animate="animate" exit="exit" className="flex-1 h-full flex flex-col lg:flex-row overflow-hidden relative pt-16 md:pt-0 [backface-visibility:hidden]">
                    <div className="lg:w-1/3 lg:border-r-2 lg:border-black p-8 md:p-16 bg-white flex flex-col justify-center relative z-10 shrink-0">
                        <div className="sticky top-24">
                            <h2 className="fluid-text-h2 font-bold text-black leading-none tracking-tighter uppercase">Education</h2>
                            <p className="fluid-text-xl font-medium text-gray-600 max-w-xs mt-8 leading-tight">Academic background, certifications, and professional development milestones.</p>
                        </div>
                    </div>
                    <div className="flex-1 bg-dots overflow-y-auto scroll-smooth custom-scrollbar p-8 md:p-16 relative">
                        <div className="max-w-3xl mx-auto mb-20 relative">
                             <h3 className="text-3xl font-bold text-black mb-10 border-b-2 border-black inline-block pb-2 uppercase tracking-tighter">Academic History</h3>
                             <div className="space-y-10 relative">
                                {EDUCATION.map((edu) => (
                                    <div key={edu.id} className="relative flex flex-col md:flex-row gap-8 md:gap-10 group">
                                        <div className="flex-1 bg-white border-2 border-black p-8 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] md:shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] transition-all">
                                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
                                                <h4 className="fluid-text-h4 font-bold text-black tracking-tighter">{edu.degree}</h4>
                                                <span className="font-mono text-xs font-bold bg-black text-white px-4 py-1.5 self-start uppercase tracking-widest">{edu.period}</span>
                                            </div>
                                            <div className="flex items-center gap-3 mb-4"><Briefcase className="w-5 h-5 text-indigo-600" /><p className="text-base font-bold uppercase tracking-[0.2em] text-gray-600">{edu.institution}</p></div>
                                            {Array.isArray(edu.description) ? (
                                                <ul className="space-y-4 mt-8 border-t-2 border-gray-100 pt-8">{edu.description.map((item, i) => (<li key={i} className="flex items-start gap-4 text-black text-lg font-medium leading-relaxed group/item"><span className="mt-2.5 w-2.5 h-2.5 bg-black shrink-0"></span><span>{item}</span></li>))}</ul>
                                            ) : (edu.description && (<p className="text-lg font-medium text-black leading-relaxed border-t-2 border-gray-100 pt-6 mt-6">{edu.description}</p>))}
                                        </div>
                                    </div>
                                ))}
                             </div>
                        </div>
                        <div className="max-w-3xl mx-auto">
                            <div className="flex items-center gap-4 mb-10">
                                <h3 className="text-3xl font-bold text-black border-b-2 border-black inline-block pb-2 uppercase tracking-tighter m-0">Certifications</h3>
                                <motion.a
                                    href="https://drive.google.com/drive/folders/1axXeJUZ3Wz21RpcUNkwMcml39U1CJLGA?usp=sharing"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="View Certifications Folder"
                                    className="group"
                                    whileHover={{ scale: 1.15, rotate: 10 }}
                                    whileTap={{ scale: 0.9 }}
                                    animate={{
                                        y: [0, -6, 0],
                                        rotate: [0, 4, -4, 0],
                                    }}
                                    transition={{
                                        duration: 2.5,
                                        repeat: Infinity,
                                        ease: "easeInOut",
                                    }}
                                >
                                    <FileText className="w-8 h-8 text-black group-hover:text-indigo-600 transition-colors" />
                                </motion.a>
                            </div>
                             <div className="grid grid-cols-1 gap-4">
                                  {CERTIFICATIONS.map((cert) => (
                                     <div key={cert.id} className="bg-white border-2 border-black p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] transition-all cursor-default">
                                         <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 relative z-10">
                                             <div className="flex-1">
                                                 <div className="flex items-center gap-3 mb-1"><Award className="w-6 h-6 text-black" /><h4 className="font-bold text-xl md:text-2xl leading-none uppercase tracking-tighter">{cert.title}</h4></div>
                                                 <p className="text-xs font-black text-indigo-600 uppercase tracking-[0.2em] ml-9">{cert.issuer}</p>
                                             </div>
                                             <div className="text-xs font-mono font-bold border-2 border-black px-3 py-1 bg-gray-50 shrink-0 uppercase tracking-tighter shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">{cert.date}</div>
                                         </div>
                                     </div>
                                  ))}
                             </div>
                        </div>
                    </div>
                    <NextSectionButton onClick={() => handleNavigate('projects')} />
                 </motion.div>
              )}

              {activeSection === 'projects' && (
                <motion.div key="projects" variants={pageVariants} custom={!hasLoadedOnce} initial="initial" animate="animate" exit="exit" className="flex-1 h-full pt-16 pb-10 flex flex-col relative container mx-auto px-6 md:px-12 overflow-hidden [backface-visibility:hidden]">
                    <div className="flex items-end gap-2 md:gap-4 mb-10">
                      <h2 className="fluid-text-h3 font-bold text-black leading-none bg-white px-2 border-2 border-black uppercase tracking-tighter">Projects</h2>
                      <div className="h-2 w-2 md:h-4 md:w-4 bg-black animate-pulse mb-1 md:mb-2"></div>
                    </div>
                    <div className="flex-1 relative flex items-center justify-center">
                        <AnimatePresence initial={false} custom={direction} mode="popLayout">
                            <motion.div key={projectIndex} custom={direction} variants={slideVariants} initial="enter" animate="center" exit="exit" transition={{ x: { type: "spring", stiffness: 300, damping: 30 }, opacity: { duration: 0.2 } }} className="w-full max-w-4xl">
                                <div className="bg-white border-[3px] border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] md:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] flex flex-col h-full overflow-hidden group relative">
                                    <div 
                                      className="absolute inset-0 z-0 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out"
                                      style={{ backgroundColor: PROJECTS[projectIndex].hoverColor }}
                                    />
                                    <div className="p-8 md:p-12 flex flex-col flex-1 bg-transparent relative z-10">
                                        <div className="flex-1">
                                            <div className="bg-black text-white px-3 py-1 font-mono font-black text-sm z-20 inline-block mb-6 group-hover:bg-white group-hover:text-black transition-colors duration-300">
                                              PROJECT_{String(projectIndex + 1).padStart(2, '0')}
                                            </div>
                                            <div className="flex flex-wrap gap-2 mb-6">
                                              {PROJECTS[projectIndex].tags.map(tag => (
                                                <span key={tag} className="text-[10px] md:text-[11px] font-black uppercase border-2 border-black px-3 py-1 bg-gray-50 tracking-tighter group-hover:bg-white group-hover:border-white group-hover:text-black transition-colors duration-300">
                                                  {tag}
                                                </span>
                                              ))}
                                            </div>
                                            
                                            <div className="flex flex-wrap items-center gap-x-6 gap-y-4 mb-6">
                                                <h3 
                                                  className="glitch-heading fluid-text-h3 font-black text-black uppercase tracking-tighter leading-none group-hover:text-white transition-colors duration-300"
                                                  data-text={PROJECTS[projectIndex].title}
                                                >
                                                  {PROJECTS[projectIndex].title}
                                                </h3>
                                                {PROJECTS[projectIndex].isCapstone && (
                                                    <motion.div 
                                                        initial={{ scale: 0.8, opacity: 0 }}
                                                        animate={{ scale: 1, opacity: 1 }}
                                                        transition={{ delay: 0.2 }}
                                                        className="shrink-0"
                                                    >
                                                        <span className="bg-[#fde047] text-black border-2 border-black px-4 py-2 text-sm font-black uppercase tracking-widest shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex items-center gap-2 group-hover:bg-white group-hover:text-black transition-colors duration-300">
                                                            <Award className="w-5 h-5" />
                                                            Capstone Project
                                                        </span>
                                                    </motion.div>
                                                )}
                                            </div>

                                            <p className="text-black font-medium fluid-text-lg leading-relaxed mb-8 group-hover:text-white transition-colors duration-300">
                                              {PROJECTS[projectIndex].description}
                                            </p>
                                        </div>
                                        <div className="flex flex-col sm:flex-row gap-4 mt-auto">
                                          {(() => {
                                              const currentProject = PROJECTS[projectIndex];
                                              const isSoloGithubButton = currentProject.github && currentProject.github !== '#' && (currentProject.link === currentProject.github || !currentProject.link || currentProject.link === '#');
                                              
                                              return <>
                                                  {currentProject.link && currentProject.link !== '#' && currentProject.link !== currentProject.github && (
                                                      <Button variant="primary" className="flex-1 gap-3 uppercase tracking-tighter text-xl h-16 group/btn group-hover:bg-transparent group-hover:text-white group-hover:border-white" onClick={() => window.open(currentProject.link, '_blank')}>Live Demo <ExternalLink className="w-6 h-6 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" /></Button>
                                                  )}
                                                  {currentProject.github && currentProject.github !== '#' && (
                                                    <Button 
                                                      variant={isSoloGithubButton ? 'primary' : 'secondary'} 
                                                      className={`${isSoloGithubButton ? 'flex-1 gap-3 uppercase tracking-tighter text-xl' : 'px-8'} h-16 group/git group-hover:bg-transparent group-hover:text-white group-hover:border-white`} 
                                                      onClick={() => window.open(currentProject.github!, '_blank')}
                                                    >
                                                      <Github className="w-7 h-7 group-hover/git:scale-110 transition-transform" />
                                                      {isSoloGithubButton && <span className="ml-2">View on GitHub</span>}
                                                    </Button>
                                                  )}
                                              </>
                                          })()}
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                        <div className="absolute top-1/2 -translate-y-1/2 -left-4 md:-left-12 z-30"><button onClick={() => paginate(-1)} className="bg-white border-[3px] border-black p-4 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] transition-all"><ChevronLeft className="w-8 h-8 text-black" /></button></div>
                        <div className="absolute top-1/2 -translate-y-1/2 -right-4 md:-right-12 z-30"><button onClick={() => paginate(1)} className="bg-white border-[3px] border-black p-4 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] transition-all"><ChevronRight className="w-8 h-8 text-black" /></button></div>
                    </div>
                    <div className="mt-8 flex justify-center items-center gap-6 font-mono font-black text-xl relative"><span className="text-black">0{projectIndex + 1}</span><div className="h-0.5 w-12 bg-black/20 relative overflow-hidden"><motion.div className="absolute inset-0 bg-black" initial={false} animate={{ x: `${(projectIndex / (PROJECTS.length - 1)) * 100 - 100}%` }} /></div><span className="text-gray-300">0{PROJECTS.length}</span></div>
                    <NextSectionButton onClick={() => handleNavigate('contact')} />
                 </motion.div>
              )}

              {activeSection === 'contact' && (
                <motion.div key="contact" variants={pageVariants} custom={!hasLoadedOnce} initial="initial" animate="animate" exit="exit" className="flex-1 flex items-center justify-center h-full pt-24 md:pt-32 pb-16 relative z-10 container mx-auto px-6 md:px-12 overflow-y-auto scroll-smooth scrollbar-hide [backface-visibility:hidden]">
                   <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                      <div className="flex flex-col gap-10 lg:text-left text-center lg:items-start items-center">
                        <div>
                          <h2 className="fluid-text-h2 font-bold mb-8 text-black uppercase tracking-tighter whitespace-nowrap animate-pulse-text">LETS CONNECT !</h2>
                          <p className="fluid-text-xl font-medium text-gray-700 leading-relaxed max-w-md">I'm open to interesting opportunities and conversations. Let's build something efficient together.</p>
                        </div>
                        <div className="bg-white border-2 border-black rounded-2xl p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] md:shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] flex flex-col gap-8 w-full max-w-md text-left">
                            <div className="flex items-center gap-6"><div className="w-14 h-14 flex shrink-0 items-center justify-center bg-[#fde047] border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"><Mail className="w-7 h-7 text-black" /></div><div className="text-xl font-bold truncate">kishangosai610@gmail.com</div></div>
                            <div className="flex items-center gap-6"><div className="w-14 h-14 flex shrink-0 items-center justify-center bg-[#4ade80] border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"><Phone className="w-7 h-7 text-black" /></div><div className="text-xl font-bold truncate">(+27) 65 896 3189</div></div>
                            <a href="https://www.linkedin.com/in/kishan-gosai06/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-6 group"><div className="w-14 h-14 flex shrink-0 items-center justify-center bg-[#0ea5e9] border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] group-hover:translate-x-1 group-hover:translate-y-1 transition-all"><Linkedin className="w-7 h-7 text-black" /></div><div className="text-xl font-bold truncate group-hover:text-sky-600 transition-colors">LinkedIn Profile</div></a>
                            <a href="https://github.com/GosaiKishan" target="_blank" rel="noopener noreferrer" className="flex items-center gap-6 group"><div className="w-14 h-14 flex shrink-0 items-center justify-center bg-[#94a3b8] border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] group-hover:translate-x-1 group-hover:translate-y-1 transition-all"><Github className="w-7 h-7 text-black" /></div><div className="text-xl font-bold truncate group-hover:text-slate-500 transition-colors">GitHub Repository</div></a>
                        </div>
                      </div>
                      <div className="w-full h-[400px] lg:h-[600px] relative hidden lg:block">
                        <Suspense fallback={<div className="w-full h-full flex items-center justify-center text-black font-mono">Loading Core...</div>}>
                          <Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
                              <ambientLight intensity={1.5} />
                              <pointLight position={[10, 10, 10]} intensity={1} />
                              <pointLight position={[-10, -10, -10]} intensity={0.5} color="#4338ca" />
                              <CyberCore />
                          </Canvas>
                        </Suspense>
                      </div>
                   </div>
                </motion.div>
              )}

            </AnimatePresence>
          </main>

          {activeSection === 'contact' && <Assistant />}
        </div>
      )}
    </>
  );
}

export default App;