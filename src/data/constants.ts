import { NavLink, SocialLink, Stat, ProcessStep } from '@/types';

export const NAV_LINKS: NavLink[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    platform: "GitHub",
    url: "https://github.com/FBK-Manuel/",
    icon: "github",
  },
  {
    platform: "LinkedIn",
    url: "https://linkedin.com/in/nweke-emmanuel-somtochi-73770024b",
    icon: "linkedin",
  },
  { platform: "Email", url: "mailto:somtochinwekee@gmail.com", icon: "email" },
];

export const STATS: Stat[] = [
  { value: '6+', label: 'Years of Development Experience' },
  { value: '20+', label: 'Projects Built' },
  { value: 'Web', label: 'Development' },
  { value: 'End-to-End', label: 'Product Development' },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Discovery',
    description: 'Understand the business, users, and requirements. Define the problem space and success criteria.',
  },
  {
    number: '02',
    title: 'Architecture',
    description: 'Design the technical architecture, database schema, API contracts, and system boundaries.',
  },
  {
    number: '03',
    title: 'Development',
    description: 'Build the product using clean, maintainable code with regular checkpoints and feedback.',
  },
  {
    number: '04',
    title: 'Testing',
    description: 'Test functionality, performance, security, and edge cases. Ensure reliability before release.',
  },
  {
    number: '05',
    title: 'Deployment',
    description: 'Deploy the application and configure the production environment with monitoring and CI/CD.',
  },
  {
    number: '06',
    title: 'Support',
    description: 'Monitor, improve, and maintain the product. Iterate based on usage and feedback.',
  },
];

export const PERSONAL_INFO = {
  name: 'Emmanuel Somtochi Nweke',
  shortName: 'Emmanuel Nweke',
  title: 'Full-Stack Developer',
  email: 'somtochinwekee@gmail.com',
  location: 'Remote / Worldwide',
  resumeUrl: '/files/resume_fullstack.pdf',
  heroHeadline: 'I build digital products that solve real problems.',
  heroSubheadline: 'Full-stack developer focused on building reliable web and mobile applications, scalable APIs, authentication systems, payment integrations, and modern user experiences.',
  aboutHeadline: 'A developer who thinks beyond the code.',
  aboutContent: [
    'I am a full-stack developer who enjoys taking products from ideas to production. With experience across frontend development, backend engineering, API development, database architecture, authentication, payment integrations, cloud storage, mobile development, and third-party integrations, I bring a comprehensive approach to software development.',
    'I care about clean architecture, maintainable code, security, performance, scalability, and user experience. Every project I work on is an opportunity to build something that works well and can be maintained long-term.',
  ],
  contactHeadline: 'Have an idea? Let\'s build it.',
  contactSubheadline: 'Whether you\'re building a startup, launching a new product, or improving an existing application, let\'s discuss how technology can turn your idea into something real.',
};
