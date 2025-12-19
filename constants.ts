
import { Experience, Project, Education, Certification } from './types';

export const PORTFOLIO_OWNER = "Kishan Gosai";

export const NAV_LINKS = [
  { name: 'Home', id: 'home' },
  { name: 'About', id: 'about' },
  { name: 'Technical Competencies', id: 'skills' },
  { name: 'Experience', id: 'experience' },
  { name: 'Education', id: 'education' },
  { name: 'Projects', id: 'projects' },
  { name: 'Contact', id: 'contact' },
];

export const SKILLS = [
  "React",
  "TypeScript",
  "Node.js",
  "Python",
  "Tailwind",
  "Three.js",
  "Google Cloud",
  "OpenAI",
  "Next.js",
  "Git",
  "Docker",
  "SQL"
];

const PROJECT_HOVER_COLORS = [
  '#4338ca', // Indigo
  '#be185d', // Pink
  '#059669', // Emerald
  '#d97706', // Amber
  '#0e7490', // Cyan
  '#86198f', // Fuchsia
  '#c2410c', // Orange
];

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'S.P.A.R.K',
    description: 'Smart Personal AI Resume Kit. An AI-powered resume building toolkit designed to help professionals craft the perfect resume. S.P.A.R.K provides intelligent suggestions, template customization, and keyword optimization to make your profile stand out.',
    tags: ['React', 'TypeScript', 'AI/NLP', 'Tailwind CSS', 'UI/UX Design'],
    link: 'https://s-p-a-r-k-ten.vercel.app/',
    github: 'https://github.com/GosaiKishan/S.P.A.R.K'
  },
  {
    id: '2',
    title: 'MindVerse',
    description: 'An innovative web application that leverages generative AI to create compelling and creative content. MindVerse allows users to generate text, brainstorm ideas, and unlock new possibilities with the power of AI.',
    tags: ['React', 'Next.js', 'Tailwind CSS', 'Generative AI', 'Vercel' , 'HTML'],
    link: 'https://mind-verse-one.vercel.app/',
    github: 'https://github.com/GosaiKishan/MindVerse'
  },
  {
    id: '3',
    title: 'AURA',
    description: 'Artificial Understanding and Response Assistant. A collaborative project developed using AWS PartyRock, leveraging generative AI for intelligent understanding and response generation.',
    tags: ['AWS PartyRock', 'Generative AI'],
    link: 'https://partyrock.aws/u/KishanGosai007/HbgywbRUF/AURA-(Artificial-Understanding-and-Response-Assistant)',
  },
  {
    id: '4',
    title: 'DeepSeeker Figma Prototype',
    description: 'A collaborative Figma prototype showcasing UI/UX design and interactive flows for the DeepSeeker application.',
    tags: ['Figma', 'UI/UX Design', 'Prototyping', 'Collaboration'],
    link: 'https://www.figma.com/proto/4liiOiq63cAI9lr4SFnZ52/DeepSeeker-Prototype?node-id=14-69&t=RYKbjfu7eT0YtV50-1&starting-point-node-id=14%3A69',
  },
  {
    id: '5',
    title: 'SyncNet',
    description: 'SyncNet is an interactive dashboard that helps users analyze the emotional tone in text data such as customer reviews or social media posts using Gemini.',
    tags: ['Next.js', 'TypeScript', 'Gemini API', 'Tailwind CSS', 'Vercel'],
    link: 'https://sync-net-seven.vercel.app/',
    github: 'https://github.com/GosaiKishan/SyncNet'
  },
  {
    id: '6',
    title: 'Bias Audit Analysis',
    description: 'An analysis of bias in a machine learning dataset or model, identifying ethical concerns and proposing concrete mitigation strategies.',
    tags: ['Python', 'Pandas', 'Responsible AI', 'Data Analysis', 'Matplotlib'],
    link: 'https://github.com/GosaiKishan/Bias-Audit-Report-',
    github: 'https://github.com/GosaiKishan/Bias-Audit-Report-'
  },
  {
    id: '7',
    title: 'MzansiFix',
    description: 'A conceptual application designed to streamline community service requests and reporting within South Africa. MzansiFix empowers citizens to report local issues and track resolution.',
    tags: ['React', 'Firebase', 'Tailwind CSS', 'Mapping API', 'PWA' , 'TypeScript','Gemini API'],
    link: 'https://mzansifix-tau.vercel.app/',
    github: 'https://github.com/GosaiKishan/Mzansi-Fix',
    isCapstone: true
  }
].map((project, index) => ({
  ...project,
  hoverColor: PROJECT_HOVER_COLORS[index % PROJECT_HOVER_COLORS.length],
}));

export const EXPERIENCES: Experience[] = [
  {
    id: '1',
    role: 'Digital Associate',
    company: 'CAPACITI Digital Career Accelerator',
    period: 'Oct 2025 - Present',
    description: [
      "Engaged in an intensive, project-based program focused on full-stack development, cloud technologies, and AI integration.",
      "Collaborated in agile teams to design, develop, and deploy web applications, contributing to both front-end and back-end components.",
      "Applied UX/UI principles to create intuitive user interfaces and leveraged generative AI APIs for innovative features.",
      "Gained practical experience in modern software development workflows, including version control with Git, CI/CD, and cloud deployment."
    ]
  }
];

export const EDUCATION: Education[] = [
  {
    id: '1',
    degree: 'Bachelor of Commerce in Information Technology Management',
    institution: 'MANCOSA',
    period: '2022 - 2024',
    description: [
      "Cum Laude graduate with an academic foundation built on a comprehensive curriculum in Information Technology Management.",
      "Holistic framework integrating IT Services Management, Systems Analysis & Design, and Informatics.",
      "Completed essential coursework in Business Analytics, Project Management, and Economics.",
      "Grounded in critical governance principles of IT Law and Ethics.",
      "Equipped with a versatile skill set focused on aligning technology with business efficiency, strategic oversight, and ethical implementation."
    ]
  }
];

export const CERTIFICATIONS: Certification[] = [
  { id: 'c1', title: 'Introducing Generative AI with AWS', issuer: 'Udacity', date: 'Jun 2025', description: 'Training on AWS Bedrock and GenAI.' },
  { id: 'c2', title: 'AWS Educate Machine Learning Foundations', issuer: 'Amazon Web Services (AWS)', date: 'Jul 2025', description: 'ML fundamentals on AWS.' },
  { id: 'c3', title: 'FNB App Academy: Full Stack Development', issuer: 'FNB South Africa', date: 'Jul 2025', description: 'Intensive full-stack development.' },
  { id: 'c4', title: 'AI For Everyone', issuer: 'DeepLearning.AI', date: 'Oct 8, 2025', description: 'Non-technical AI foundation.' },
  { id: 'c5', title: 'Introduction to Artificial Intelligence (AI)', issuer: 'IBM', date: 'Oct 13, 2025', description: 'AI history and apps.' },
  { id: 'c6', title: 'Introduction to Generative AI', issuer: 'Google Cloud', date: 'Oct 13, 2025', description: 'Google Cloud GenAI basics.' },
  { id: 'c7', title: 'AI Essentials', issuer: 'Intel', date: 'Oct 13, 2025', description: 'Intel AI technologies.' },
  { id: 'c8', title: 'AI Foundations: Prompt Engineering with ChatGPT', issuer: 'Arizona State University', date: 'Oct 24, 2025', description: 'Advanced prompt design.' },
  { id: 'c9', title: 'Generative AI with Large Language Models', issuer: 'AWS & DeepLearning.AI', date: 'Oct 27, 2025', description: 'LLM fine-tuning.' },
  { id: 'c10', title: 'Introduction to Responsible AI', issuer: 'Google Cloud', date: 'Oct 31, 2025', description: 'Ethical AI principles.' },
  { id: 'c11', title: 'Artificial Intelligence on Microsoft Azure', issuer: 'Microsoft', date: 'Nov 1, 2025', description: 'Azure AI services.' },
  { id: 'c12', title: 'Building AI Powered Chatbots Without Programming', issuer: 'IBM', date: 'Nov 10, 2025', description: 'Conversational AI.' },
  { id: 'c13', title: 'Trustworthy AI: Managing Bias, Ethics, and Accountability', issuer: 'Johns Hopkins University', date: 'Nov 10, 2025', description: 'AI ethics depth.' },
  { id: 'c14', title: 'Generative AI for Everyone', issuer: 'DeepLearning.AI', date: 'Nov 10, 2025', description: 'GenAI impact.' },
  { id: 'c15', title: 'Python for Data Science, AI & Development', issuer: 'IBM', date: 'Nov 10, 2025', description: 'Python for AI.' },
  { id: 'c16', title: 'Artificial Intelligence (AI) Bootcamp', issuer: 'Coursera', date: 'Nov 2025', description: 'End-to-end AI training.' }
];

export const SYSTEM_INSTRUCTION = `You are an AI assistant for Kishan Gosai's portfolio website.
Your name is Assistant.
You are helpful, professional, and concise.
You have access to the following information about Kishan:

Bio: I’m Kishan Gosai, a Cum Laude BCom in Information and Technology Management graduate and full-stack developer passionate about AI, digital innovation, and creating intelligent, user-focused interfaces.

Skills: React, TypeScript, Node.js, Python, Tailwind, Three.js, Google Cloud, OpenAI, Next.js, Git, Docker, SQL.

Experience:
- Digital Associate at CAPACITI Digital Career Accelerator (Oct 2025 - Present).

Projects:
- S.P.A.R.K: Smart Personal AI Resume Kit.
- MindVerse: Creative generative content platform.
- AURA: Response assistant.
- DeepSeeker Figma Prototype.
- SyncNet: Emotional tone analyzer.
- Bias Audit Analysis: Ethical AI study.
- MzansiFix: Community service request platform.

Education:
- BCom in IT Management from MANCOSA (2022-2024), Cum Laude graduate.

Certifications: Over 15 professional certifications in AI, Cloud Computing, and Full Stack Development from Udacity, AWS, IBM, Google Cloud, and Microsoft.

Contact: kishangosai610@gmail.com, Phone: (+27) 65 896 3189, LinkedIn (kishan-gosai06), GitHub (GosaiKishan).

Answer user queries about Kishan's background, skills, and projects based on this information. If you don't know the answer, politely state that you only have information about his professional portfolio.`;