import { Project } from '@/types';

export const projects: Project[] = [
  {
    id: "wearhfg",
    name: "Hunger For God",
    description:
      "A modern, soul‑nourishing church website that connects believers with sermons, events, prayer requests, and community life. Designed to spread the Gospel and foster spiritual growth.",
    problem:
      "Many church communities struggle to maintain an engaging online presence. Members lacked a central hub to access teachings, stay informed about events, request prayer, and connect with one another. The church needed a digital platform that reflects its mission and serves both regular attendees and seekers.",
    solution:
      "Built a full‑featured website with a rich sermon library (audio/video), an event calendar, a prayer request system, and a blog for devotional content. The platform is content‑managed so that pastors can easily upload new sermons and announcements without technical help.",
    myRole:
      "Led the end‑to‑end development – from UI/UX design to full‑stack implementation. Built a custom CMS for content management, integrated a media player for sermons, and developed a responsive frontend with React and Tailwind CSS.",
    architecture:
      "The frontend is built with React and TypeScript, styled with Tailwind CSS. The backend uses Laravel with a MySQL database, serving a REST API. Admin content is managed via a secure dashboard, and sermons are stored with CDN integration for fast streaming.",
    challenges:
      "Ensuring the sermon media loads fast and is accessible on mobile networks – solved by using a CDN and lazy loading. Another challenge was building an intuitive admin interface for non‑technical pastors; a user‑friendly dashboard was designed with clear workflows.",
    results:
      "The website now serves as the church's digital home, with weekly sermon downloads and event registrations growing steadily. The prayer request feature has strengthened community bonds, and the site has received positive feedback from both members and visitors.",
    technologies: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Laravel",
      "MySQL",
      "REST API",
      "CDN",
    ],
    keyFeatures: [
      "Sermon library (audio/video)",
      "Event calendar with registration",
      "Prayer request submission",
      "Devotional blog",
      "Admin content management system",
      "Responsive mobile‑first design",
      "Social media integration",
    ],
    githubUrl: "https://github.com/FBK-Manuel/wearehfg",
    liveUrl: "https://wearhfg.org",
    image: "/project-hfg.svg", // update if you have a logo
    category: "Church & Community",
  },

  {
    id: "acezonia",
    name: "Acezonia",
    description:
      "A global matching platform designed to connect people, businesses, and opportunities through a modern web experience.",
    problem:
      "Creating a scalable platform that matches users based on multiple criteria while maintaining performance and providing an intuitive interface for both sides of the marketplace.",
    solution:
      "Developed a modern matching platform with a sophisticated matching algorithm, real-time messaging, and a clean dashboard for managing connections and opportunities.",
    myRole:
      "Built the frontend with React and TypeScript, implementing the matching interface, user profiles, and dashboard. Developed backend APIs for matching logic, user management, and real-time notifications.",
    architecture:
      "React frontend with Tailwind CSS for styling. PHP backend exposing REST APIs. MySQL database with optimized queries for matching operations. Real-time updates via WebSocket connections for instant notifications.",
    challenges:
      "Designing a matching algorithm that scales with growing user data while maintaining sub-second response times. Implemented database indexing strategies and query optimization. Another challenge was building a responsive interface that works equally well on mobile and desktop for users across different regions.",
    results:
      "The platform successfully connects users across multiple regions with fast matching responses and an intuitive interface that works on all devices.",
    technologies: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "PHP",
      "MySQL",
      "WebSocket",
      "REST API",
      "Paystack",
    ],
    keyFeatures: [
      "Smart matching algorithm",
      "Real-time messaging",
      "User profiles & verification",
      "Connection dashboard",
      "Notification system",
      "Responsive design",
    ],
    githubUrl: "https://github.com/FBK-Manuel/verolink",
    liveUrl: "https://acezonia.com",
    image: "/files/acezonia-logo.png",
    category: "Social Platform",
  },
  {
    id: "trevorbeats",
    name: "TrevorBeats",
    description:
      "A digital music marketplace platform for producers to sell beats and for artists to discover and purchase music.",
    problem:
      "Music producers needed a reliable platform to sell beats securely, handle payments, and deliver files automatically. Artists needed a way to browse, preview, and purchase beats with confidence.",
    solution:
      "Built a complete music marketplace with secure file delivery, integrated payment processing, user account management, and a browsing experience optimized for discovering beats.",
    myRole:
      "Developed the full application including backend architecture, payment integration, secure file storage and delivery, user authentication, and the frontend interface for browsing and purchasing.",
    architecture:
      "PHP backend with MySQL database. Cloud storage for audio files with secure, expiring download links. Payment gateway integration for transactions. Frontend built with JavaScript and modern CSS for a smooth browsing experience.",
    challenges:
      "Securing digital file delivery so purchased beats cannot be shared freely. Implemented time-limited, signed download URLs with access tracking. Another challenge was handling large audio file uploads and streaming previews efficiently, solved with chunked uploads and audio streaming optimization.",
    results:
      "The platform handles beat uploads, secure sales, automatic delivery, and payment processing. Producers can upload and manage their catalog while artists can browse and purchase with confidence.",
    technologies: [
      "PHP",
      "MySQL",
      "JavaScript",
      "REST API",
      "Cloud Storage",
      "Payment Gateway",
      "JWT",
      "Paypal",
      "Stripe",
      "NowPayment",
      "Paystack",
    ],
    keyFeatures: [
      "Beat upload & catalog management",
      "Secure payment processing",
      "Automatic file delivery",
      "Audio preview streaming",
      "User accounts & favorites",
      "Sales analytics dashboard",
    ],
    githubUrl: "https://github.com/FBK-Manuel/trevorstore-backend",
    liveUrl: "https://trevorbeats.com",
    image: "/files/trevovbeats-logo.png",
    category: "Music Marketplace",
  },
  {
    id: "ukraftstore",
    name: "Ukraftstore",
    description:
      "An artisan e‑commerce platform connecting buyers with handcrafted designs – from custom decor and fashion accessories to bespoke gifts, all made by skilled craftspeople.",
    problem:
      "Artisans and small‑scale craftspeople lacked a dedicated online marketplace to showcase and sell their unique products. Buyers searching for handcrafted items often had to sift through mass‑produced goods on large platforms. There was no seamless way to build trust, tell the story behind each piece, and manage orders efficiently.",
    solution:
      "Built a curated e‑commerce store where artisans can list their handcrafted products with rich media, story‑telling sections, and direct customer interaction. The platform handles inventory, payment processing, order tracking, and reviews, all tailored for the craft community.",
    myRole:
      "Led the full‑stack development – from designing the database schema and building the REST API to crafting a responsive, user‑friendly frontend. Integrated payment gateways, implemented search and filtering, and built an artisan dashboard for order management.",
    architecture:
      "React frontend with TypeScript and Tailwind CSS for a polished UI. Backend built with Node.js and Express, using PostgreSQL for product and user data. Payment processing via Stripe and PayPal, with Redis caching for product listings. Deployed on AWS with a CI/CD pipeline.",
    challenges:
      "Creating a search experience that understands craft categories and tags (e.g., 'macrame', 'pottery', 'hand‑woven') – solved with full‑text search and faceted filtering. Another challenge was ensuring artisans can easily upload high‑resolution product images without slowing down the site; integrated a CDN with image optimization.",
    results:
      "The store now hosts over 200 artisans and thousands of unique products. Average order value has grown steadily, and customer reviews highlight the quality and authenticity of the handcrafted goods. The platform has become a go‑to destination for conscious shoppers.",
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "PHP",
      "MVC",
      "MySQL",
      "Squadco",
    ],
    keyFeatures: [
      "Product listings with artisan stories",
      "Secure payment processing",
      "Inventory and order management",
      "Artisan dashboard",
      "Advanced search & category filters",
      "Customer reviews & ratings",
      "Wishlist and cart functionality",
      "Email notifications",
    ],
    githubUrl: "https://github.com/sleek-ennju/ukraft-store",
    liveUrl: "https://ukraftstore.com",
    image: "/project-ukraftstore.svg",
    category: "E‑commerce & Handicrafts",
  },

  {
    id: "skillwave",
    name: "SkillWave Admin Panel",
    description:
      "A powerful admin dashboard for the SkillWave gig‑economy platform, where users can hire skilled professionals for on‑demand tasks. The panel controls every aspect of the mobile app (Android & iOS), from user management to task moderation and financial oversight.",
    problem:
      "The SkillWave mobile app needed a robust back‑end control center to handle user registrations, task postings, payments, disputes, and analytics. Without a unified admin interface, moderating content, managing transactions, and tracking platform health was time‑consuming and error‑prone.",
    solution:
      "Built a full‑featured React admin panel with real‑time updates, comprehensive data tables, role‑based access, and a clean, mobile‑responsive design. The dashboard provides super‑admins and moderators with tools to manage users, approve tasks, monitor payments, and view key metrics at a glance.",
    myRole:
      "Led the frontend development using React and TypeScript, integrating with a REST API backend. Designed the UI/UX with Tailwind CSS, implemented state management (Redux Toolkit), and built reusable components for tables, charts, and forms. Also contributed to the backend API design to ensure smooth data flow.",
    architecture:
      "The admin panel is a React SPA with TypeScript and Tailwind CSS, using Redux Toolkit for state and RTK Query for API caching. It consumes a Laravel backend with a PostgreSQL database. Real‑time notifications are handled via WebSockets (Pusher). Authentication is JWT‑based with role‑based permissions.",
    challenges:
      "Handling large datasets in tables while keeping performance high – solved with server‑side pagination and lazy loading. Ensuring data consistency across real‑time updates from the mobile app – used WebSockets and optimistic UI updates. Also built a flexible role/permission system to restrict access to sensitive actions.",
    results:
      "The admin panel reduced moderation time by 70% and gave platform owners clear visibility into user behavior, task flow, and revenue. It now supports thousands of daily active users and scales effortlessly as the platform grows.",
    technologies: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Redux Toolkit",
      "PHP",
      "MySQL",
      "WebSockets",
      "JWT",
    ],
    keyFeatures: [
      "User management (view, suspend, verify)",
      "Task moderation (approve/reject listings)",
      "Payment and transaction monitoring",
      "Real‑time analytics dashboard",
      "Role‑based permissions (admin/moderator)",
      "Dispute resolution tools",
      "Audit logs and activity tracking",
      "Push notification scheduling",
    ],
    githubUrl: "https://github.com/FBK-Manuel/skillwave",
    liveUrl: "https://admin.skillwave.com",
    image: "/project-skillwave.svg",
    category: "Admin Panels & SaaS",
  },

  {
    id: "admin_aceonia",
    name: "Acezonia Admin Panel",
    description:
      "A powerful administrative dashboard for the Acezonia platform, providing real‑time oversight of users, content, transactions, and system performance in one unified interface.",
    problem:
      "As the Acezonia ecosystem expanded, administrators lacked a single tool to monitor user activity, moderate content, track financial transactions, and detect anomalies. Decisions were delayed due to fragmented data scattered across multiple systems.",
    solution:
      "Built a centralized admin panel with live dashboards, user and content management modules, detailed activity logs, and automated alerts. The panel consolidates all critical metrics and enables quick action through intuitive workflows.",
    myRole:
      "Led the full‑stack development of the admin dashboard – architecting the backend API, designing the database schema, implementing role‑based access control, and crafting a responsive React frontend with real‑time updates.",
    architecture:
      "Laravel backend with MySQL for data storage and Redis for caching and pub/sub real‑time events. React frontend with TypeScript and Tailwind CSS. The dashboard communicates via REST APIs and WebSocket connections for live metrics.",
    challenges:
      "Processing high‑volume activity logs and rendering them without performance degradation – solved by implementing database indexing, chunked loading, and virtualized tables. Another challenge was building a flexible permission system to cater to different admin roles (super admin, moderator, finance, etc.).",
    results:
      "The Acezonia Admin Panel has become the command center for the platform, reducing incident response time by 60% and giving leadership real‑time visibility into business metrics. It is actively used by the operations, finance, and moderation teams.",
    technologies: [
      "React",
      "TypeScript",
      "PHP",
      "MySQL",
      "Rest API",
      "WebSocket",
      "Tailwind CSS",
      "JWT",
      "Paystack",
    ],
    keyFeatures: [
      "Real‑time activity dashboard",
      "User and role management",
      "Content moderation tools",
      "Transaction monitoring",
      "Audit logs with search",
      "Automated alerts",
      "System health metrics",
      "Role‑based access control",
    ],
    githubUrl: "https://github.com/FBK-Manuel/acezonia-admin",
    liveUrl: "https://admin.acezonia.com",
    image: "/project-acezonia-admin.svg",
    category: "Admin Dashboard & Monitoring",
  },
];
