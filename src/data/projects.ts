import { Project } from '@/types';

export const projects: Project[] = [
  {
    id: "pretty-data",
    name: "Pretty Data",
    description:
      "Everyday digital services, made simple. Pretty Data brings mobile data, airtime, electricity bills, and TV subscriptions into one clean, secure account — so paying for what you need takes seconds, not stress.",
    problem:
      "Everyday bill payments and mobile top-ups often involve juggling multiple cluttered apps, slow interfaces, and unclear transaction statuses. Users needed a single, fast, and reliable hub to purchase data, buy airtime, and settle utility bills without friction.",
    solution:
      "Built a responsive, mobile-first digital services platform with an app-like dashboard. Users can fund their wallet seamlessly via Paystack, trigger instant VTU purchases, toggle balance privacy, and track filterable transaction histories with clear statuses.",
    myRole:
      "Led the end-to-end architecture and full-stack development — designing the mobile-first React and TypeScript interface, engineering the Node.js/Express REST API with Prisma and MySQL, and integrating Paystack and VTU.ng payment and fulfillment gateways.",
    architecture:
      "The frontend is built with React and TypeScript, styled with Tailwind CSS for a responsive, app-like experience featuring mobile bottom navigation. The backend runs on Node.js and Express, exposing RESTful APIs backed by Prisma ORM and a MySQL database, with Paystack handling wallet funding and VTU.ng powering automated service delivery.",
    challenges:
      "Ensuring reliable transaction reconciliation between Paystack wallet funding and third-party VTU.ng fulfillment APIs — solved by implementing robust webhook verification, idempotent transaction handling, and clear status tracking in MySQL.",
    results:
      "Delivered a fast, production-ready web platform live at prettydata.ng that streamlines everyday digital utilities into one-tap actions, giving users real-time transaction transparency, balance privacy controls, and dependable service fulfillment.",
    technologies: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "Prisma",
      "MySQL",
      "REST API",
      "Paystack",
      "VTU.ng",
    ],
    keyFeatures: [
      "Quick actions for mobile data, airtime, electricity bills, and TV subscriptions",
      "App-like, mobile-first dashboard with bottom navigation",
      "One-tap wallet balance privacy toggle (hide/reveal)",
      "Filterable transaction history with real-time statuses",
      "Automated wallet funding via Paystack integration",
      "Instant digital service fulfillment via VTU.ng API",
      "Account and security controls in settings",
    ],
    githubUrl: "https://github.com/FBK-Manuel/pretty-data",
    liveUrl: "https://prettydata.ng",
    image: "/project-pretty-data.svg", // update with your Pretty Data logo path
    category: "Fintech & Digital Services",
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
    githubUrl: "https://github.com/FBK-Manuel/trevor_beats_store_fk",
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
    id: "pretty-data-admin",
    name: "Pretty Data Admin Panel",
    description:
      "A comprehensive administrative control center for the Pretty Data digital services platform. Designed to oversee user wallets, monitor Paystack inflows and VTU.ng fulfillment logs, manage service pricing, and maintain operational transparency across mobile data, airtime, electricity, and TV transactions.",
    problem:
      "Managing a live digital utility and VTU platform requires real-time visibility into wallet funding, third-party API fulfillment statuses, and user account activity. Without a unified administrative console, tracking failed transactions, reconciling Paystack deposits with VTU.ng deliveries, and updating service plans would be slow and error-prone.",
    solution:
      "Built a secure, responsive React and TypeScript admin dashboard integrated directly with the Pretty Data backend. Administrators can monitor platform revenue, inspect and filter every wallet and utility transaction, manage user accounts, configure data/service pricing, and resolve failed or pending VTU deliveries from one clean interface.",
    myRole:
      "Led the end-to-end architecture and full-stack implementation — designing the administrative UI in React, TypeScript, and Tailwind CSS, building protected role-based REST API endpoints in Node.js and Express with Prisma and MySQL, and integrating real-time reconciliation views for Paystack and VTU.ng.",
    architecture:
      "The admin interface is built with React, TypeScript, and Tailwind CSS, communicating with a Node.js and Express REST API secured via JWT authentication and role-based access control. Data persistence and complex transaction queries are powered by Prisma ORM and MySQL, pulling live status telemetry from Paystack webhooks and VTU.ng fulfillment endpoints.",
    challenges:
      "Maintaining real-time accuracy across high-frequency micro-transactions and third-party API callbacks — solved with indexed server-side filtering in Prisma/MySQL, clear status state machines (pending, completed, failed, refunded), and audit-friendly administrative controls for manual transaction resolution.",
    results:
      "Streamlined daily platform operations and financial reconciliation, giving administrators immediate visibility into cash flow, service margins, and transaction health while enabling fast customer issue resolution.",
    technologies: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "Prisma",
      "MySQL",
      "REST API",
      "JWT",
      "Paystack",
      "VTU.ng",
    ],
    keyFeatures: [
      "Real-time revenue, wallet balance, and transaction analytics",
      "User management (account inspection, wallet adjustments, status controls)",
      "Comprehensive transaction monitoring (Paystack deposits & VTU.ng orders)",
      "Service catalog and dynamic pricing management (data, airtime, bills, TV)",
      "Transaction reconciliation and failed-order resolution tools",
      "Role-based admin authentication and protected routes",
      "Filterable audit logs and exportable transaction records",
    ],
    githubUrl: "https://github.com/FBK-Manuel/pretty-data",
    liveUrl: "https://prettydata.ng/admin",
    image: "/project-pretty-data-admin.svg", // update with your admin dashboard icon/logo path
    category: "Admin Panels & SaaS",
  },

  {
    id: "admin_acezonia",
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
