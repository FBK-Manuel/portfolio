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
      { name: "Tailwind CSS", icon: "tailwind" },
      { name: "Next.js", icon: "react" },
      // { name: 'Expo', icon: 'expo' },
    ],
  },
  {
    name: "Backend",
    skills: [
      { name: "PHP", icon: "php" },
      { name: "Laravel", icon: "laravel" },
      { name: "Node.js", icon: "nodejs" },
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
    ],
  },
  {
    name: "Tools & Infrastructure",
    skills: [
      { name: "Git", icon: "git" },
      { name: "GitHub", icon: "github" },
      { name: "Composer", icon: "composer" },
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
      { name: "Cloud Storage", icon: "cloud" },
      { name: "Authentication", icon: "auth" },
      { name: "Third-party APIs", icon: "api" },
    ],
  },
];
