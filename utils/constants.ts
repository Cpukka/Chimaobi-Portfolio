import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';
import { PersonalInfo, SkillCategory, Project, SocialLink, ProjectCategory } from '@/types';

export const personalInfo: PersonalInfo = {
  name: "Chimaobi Emmanuel Uboegbu",
  title: "Full Stack Developer & Data Analyst",
  email: "cpukka2@gmail.com, chimaobi@yahoo.com",
  phone: "+234 803 595 0927",
  location: "Abuja, Nigeria",
  about: "I'm a passionate Full Stack Developer and Data Analyst with expertise in building modern web applications and deriving insights from data. I love creating solutions that make a difference.",
  bio: "With experience in both software development and data analysis, I bring a unique perspective to problem-solving. I'm proficient in various technologies and always eager to learn new ones."
};

export const skills: SkillCategory = {
  frontend: [
    "JavaScript", "TypeScript", "React", "Next.js", "Vue.js", "HTML5", "CSS3", "Tailwind CSS"
  ],
  backend: [
    "Node.js", "Python", "C#", "ASP.NET", "Express.js", "MongoDB", "PostgreSQL", "MySQL"
  ],
  dataAnalysis: [
    "Python", "Pandas", "NumPy", "SQL", "Tableau", "Power BI", "Excel", "Data Visualization"
  ],
  tools: [
    "Git", "Docker", "AWS", "Azure", "Jira", "VS Code", "Figma"
  ]
};

export const projects: Project[] = [
  {
    id: 1,
    title: "E-Commerce Platform",
    description: "A full-stack e-commerce solution built with Next.js and MongoDB featuring user authentication, payment integration, and admin dashboard.",
    technologies: ["C#", "ASP.Net", "Azure", "Stripe"],
    image: "/images/project1.jpg",
    github: "https://github.com/chimaobi/ecommerce",
    live: "https://ecommerce-demo.com",
    category: "fullstack",
    featured: true
  },
  {
    id: 2,
    title: "Data Analytics Dashboard",
    description: "Interactive dashboard for business intelligence with real-time data visualization and reporting capabilities.",
    technologies: ["React", "Python", "FastAPI", "Chart.js"],
    image: "/images/project2.jpg",
    github: "https://github.com/chimaobi/analytics-dashboard",
    live: "https://analytics-demo.com",
    category: "data-analysis",
    featured: true
  },
  {
    id: 3,
    title: "Task Management App",
    description: "Collaborative task management application with real-time updates, team collaboration, and progress tracking.",
    technologies: ["Vue.js", "ASP.NET", "SQL Server", "SignalR"],
    image: "/images/project3.jpg",
    github: "https://github.com/chimaobi/task-manager",
    live: "https://taskmanager-demo.com",
    category: "fullstack",
    featured: false
  },
  {
    id: 4,
    title: "ASP.NET Web API",
    description: "RESTful API built with ASP.NET Core for enterprise applications with authentication and authorization.",
    technologies: ["C#", "ASP.NET", "SQL Server", "Entity Framework", "JWT"],
    image: "/images/project4.jpg",
    github: "https://github.com/chimaobi/aspnet-api",
    live: "https://api-demo.com",
    category: "backend",
    featured: true
  },
  {
    id: 5,
    title: "Data Visualization Tool",
    description: "Interactive data visualization platform for analyzing and presenting complex datasets with custom charts.",
    technologies: ["Python", "Pandas", "Plotly", "FastAPI", "React"],
    image: "/images/project5.jpg",
    github: "https://github.com/chimaobi/data-viz",
    live: "https://dataviz-demo.com",
    category: "data-analysis",
    featured: false
  },
  {
    id: 6,
    title: "Azure Cloud Deployment",
    description: "Cloud infrastructure setup and deployment pipeline for scalable web applications on Microsoft Azure.",
    technologies: ["Azure", "Docker", "CI/CD", "Terraform", "Kubernetes"],
    image: "/images/project6.jpg",
    github: "https://github.com/chimaobi/azure-deployment",
    live: "https://azure-demo.com",
    category: "devops",
    featured: false
  }
];

export const projectCategories: ProjectCategory[] = [
  { id: "all", name: "All Projects", count: projects.length },
  { id: "fullstack", name: "Full Stack", count: projects.filter(p => p.category === "fullstack").length },
  { id: "backend", name: "Backend", count: projects.filter(p => p.category === "backend").length },
  { id: "data-analysis", name: "Data Analysis", count: projects.filter(p => p.category === "data-analysis").length },
  { id: "devops", name: "DevOps", count: projects.filter(p => p.category === "devops").length },
  { id: "featured", name: "Featured", count: projects.filter(p => p.featured).length }
];

export const socialLinks = [
  {
    name: "GitHub",
    url: "https://github.com/cpukka",
    icon: FaGithub
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/chimaobi-uboegbu-401ba27a/",
    icon: FaLinkedin
  },
  {
    name: "Twitter",
    url: "https://twitter.com/chimaobi",
    icon: FaTwitter
  }
];

export const contactIcons = {
  email: FaEnvelope,
  phone: FaPhone,
  location: FaMapMarkerAlt
};