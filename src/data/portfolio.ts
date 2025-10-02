import { Portfolio } from '../types/portfolio';

export const portfolioData: Portfolio = {
  name: 'Tharindu_Sampath',
  title: 'Full Stack Developer',
  bio: 'Passionate full stack developer with expertise in modern web technologies. I love creating efficient, scalable solutions and bringing ideas to life through code.',
  avatar: '',
  
  skills: [
    { name: 'React', level: 90, category: 'frontend' },
    { name: 'TypeScript', level: 85, category: 'frontend' },
    { name: 'Tailwind CSS', level: 85, category: 'frontend' },
    { name: 'Node.js', level: 85, category: 'backend' },
    { name: 'Express.js', level: 80, category: 'backend' },
    { name: 'MongoDB', level: 80, category: 'database' },
    { name: 'MySQL', level: 75, category: 'database' },
    { name: 'Git', level: 90, category: 'tools' },
    { name: 'AWS', level: 50, category: 'tools' },
  ],
  
  projects: [
    {
      id: '1',
      title: 'E-Learning Platform',
      description: 'Full-stack e-learning platform with React, Node.js, Express.js, and MongoDB. Features include user authentication, payment processing, and admin dashboard.',
      image: "/Elearning.jpg",
      technologies: ['React', 'Node.js', 'MongoDB', 'Express.js', 'Tailwind CSS'],
      liveUrl: '',
      githubUrl: '',
      featured: true,
    },
    {
      id: '2',
      title: 'Point Of Sales system (POS system)',
      description: 'Collaborative task management application with real-time updates, drag-and-drop functionality, and team collaboration features.',
      image: '/POS.webp',
      technologies: ['Java', 'MySQL'],
      liveUrl: '',
      githubUrl: '',
      featured: true,
    },
    {
      id: '3',
      title: 'Travel Guide website',
      description: 'Interactive website with images, maps and responsive design.',
      image: '/Travel.jpg',
      technologies: ['HTML', 'CSS'],
      liveUrl: '',
      githubUrl: '',
      featured: false,
    },
    {
      id: '4',
      title: 'TETSU',
      description: 'TETSU frontend design',
      image: '/tetsu.png',
      technologies: ['Typescrypt', 'Tailwindcss', 'ReactJs'],
      liveUrl: '',
      githubUrl: '',
      featured: false,
    },
    {
      id: '5',
      title: 'Agency',
      description: 'Agency Sample web design',
      image: '/Agency.png',
      technologies: ['Typescript', 'Tailwindcss', 'ReactJs'],
      liveUrl: '',
      githubUrl: '',
      featured: false,
    },
  ],
  
  experience: [
    {
      id: '1',
      company: 'Advanced Technological Institute',
      position: 'Higher National Diploma in Information Technology',
      duration: '2023-2025',
      description: [
        
      ],
      technologies: [],
    },
    {
      id: '2',
      company: '',
      position: 'GCE A/L',
      duration: '2021',
      description: [
        
      ],
      technologies: [],
    },
    {
      id: '3',
      company: '',
      position: 'GCE O/L',
      duration: '2018',
      description: [
        
      ],
      technologies: [],
    },
  ],
  
  contact: {
    email: 'tharindusampath1126@gmail.com',
    phone: '+94 78 971 2531',
    location: 'Matara',
    linkedin: 'https://linkedin.com/in/tharindu',
    github: 'https://github.com/TharinduSampath1126',
    website: 'https://tharindu-sampath.netlify.app/',
  },
};