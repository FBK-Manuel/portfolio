import { Service } from '@/types';

export const services: Service[] = [
  {
    id: 'fullstack',
    title: 'Full-Stack Development',
    description: 'End-to-end web applications with modern frontend and scalable backend architecture. From database design to user interface, I build complete solutions.',
    icon: 'layers',
  },
  {
    id: 'backend',
    title: 'Backend & API Development',
    description: 'Secure REST APIs, authentication systems, database architecture, integrations, and backend services that power your applications.',
    icon: 'server',
  },
  {
    id: 'mobile',
    title: 'Mobile App Development',
    description: 'Cross-platform mobile applications using React Native and Expo. Build once, deploy to iOS and Android with native performance.',
    icon: 'smartphone',
  },
  {
    id: 'saas',
    title: 'SaaS Development',
    description: 'Build scalable SaaS products from MVP to production. Multi-tenant architecture, subscription management, and cloud deployment.',
    icon: 'cloud',
  },
  {
    id: 'payments',
    title: 'Payment Integration',
    description: 'Integrate payment platforms and build secure transaction workflows. From one-time purchases to subscription billing.',
    icon: 'credit-card',
  },
  {
    id: 'integration',
    title: 'System Integration',
    description: 'Connect applications with external APIs, cloud services, authentication providers, storage platforms, and other systems.',
    icon: 'plug',
  },
];
