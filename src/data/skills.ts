import { SkillCategory } from '@/types';

export const skillCategories: SkillCategory[] = [
  {
    name: "Frontend",
    skills: [
      { name: "HTML", icon: "html" },
      { name: "CSS", icon: "css" },
      { name: "JavaScript", icon: "javascript" },
      { name: "TypeScript", icon: "typescript" },
      { name: "React", icon: "react" },
      { name: "Jest", icon: "jest" },
      { name: "Tailwind CSS", icon: "tailwind" },
      { name: "W3.css", icon: "w3.css" },
      { name: "bootstrap CSS", icon: "bootstrap" },
      { name: "Material UI", icon: "Material" },
      { name: "Next.js", icon: "next" },
      // { name: 'Expo', icon: 'expo' },
    ],
  },
  {
    name: "Backend",
    skills: [
      { name: "PHP", icon: "php" },
      { name: "Laravel", icon: "laravel" },
      { name: "Node.js", icon: "nodejs" },
      { name: "Prisma", icon: "prisma" },
      { name: "Express.js", icon: "expressjs" },
      { name: "REST APIs", icon: "api" },
      { name: "MVC Architecture", icon: "mvc" },
    ],
  },
  {
    name: "Databases",
    skills: [
      { name: "MySQL", icon: "mysql" },
      { name: "PostgreSQL", icon: "postgresql" },
      { name: "Redis", icon: "redis" },
      { name: "Firestore", icon: "firestore" },
    ],
  },
  {
    name: "Tools & Infrastructure",
    skills: [
      { name: "Git", icon: "git" },
      { name: "GitHub", icon: "github" },
      { name: "Composer", icon: "composer" },
      { name: "NPM", icon: "npm" },
      { name: "Ngrok", icon: "ngrok" },
      { name: "Postman", icon: "postman" },
      { name: "Vite", icon: "vite" },
    ],
  },
  {
    name: "Integrations",
    skills: [
      { name: "Payment APIs", icon: "payment" },
      { name: "Firebase", icon: "firebase" },
      { name: "Appwrite", icon: "Appwrite" },
      { name: "AI Integration", icon: "ai" },
      { name: "Cloud Storage", icon: "cloud" },
      { name: "Payment System", icon: "payment" },
      { name: "Authentication", icon: "auth" },
      { name: "Third-party APIs", icon: "api" },
    ],
  },
];
