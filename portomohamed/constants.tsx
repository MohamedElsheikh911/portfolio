
import React from 'react';
import { Project, Skill, Certification, Education } from './types';
import { 
  Code2, Database, Layout, Globe, Smartphone, Laptop, ShieldCheck, Palette, Cpu, Zap, Activity
} from 'lucide-react';

export const TECH_EXPLANATIONS: Record<string, { title: string, text: string, type: 'flutter' | 'cyber' | 'database' | 'design' | 'code' | 'business', link?: string }> = {
  'Flutter': {
    title: 'THE UI ENGINE',
    text: 'Google’s open-source framework for building beautiful, natively compiled, multi-platform applications from a single codebase. It uses a declarative UI approach with highly customizable widgets for high-performance rendering.',
    type: 'flutter'
  },
  'Dart': {
    title: 'THE DART LANGUAGE',
    text: 'A client-optimized programming language for fast apps on any platform. It provides sound type safety, hot reload for instant development, and a powerful garbage collector.',
    type: 'flutter'
  },
  'Firebase & Firestore': {
    title: 'CLOUD ARCHITECTURE',
    text: 'A NoSQL cloud database and backend-as-a-service. It provides real-time syncing, authentication, and serverless functions to build scalable and modern mobile backends.',
    type: 'database'
  },
  'SQL & Databases': {
    title: 'DATA INTEGRITY',
    text: 'Relational database management focused on structured data storage, complex joins, and ensuring that every byte of information is consistent and secure within professional systems.',
    type: 'database'
  },
  'UI/UX Design (Figma)': {
    title: 'USER EXPERIENCE',
    text: 'Designing intuitive and delightful interfaces using Figma. Focuses on user psychology, wireframing, high-fidelity prototyping, and creating cohesive design systems.',
    type: 'design'
  },
  'Motion Design': {
    title: 'DYNAMIC VISUALS',
    text: 'Adding life to interfaces through purposeful animations. This includes micro-interactions, complex transitions, and motion graphics that guide the user and enhance delight.',
    type: 'design'
  },
  'HTML & CSS': {
    title: 'WEB FOUNDATIONS',
    text: 'The core languages of the web. HTML defines structure and accessibility, while CSS brings the visual identity, responsive layouts, and modern aesthetics to life across all devices.',
    type: 'code'
  },
  'Cybersecurity Basics': {
    title: 'SECURITY SHIELD',
    text: 'Fundamental knowledge of network security, data encryption, and threat modeling to ensure applications are resilient against modern digital attacks and data leaks.',
    type: 'cyber'
  },
  'MIS & Accounting': {
    title: 'BUSINESS ENGINE',
    text: 'Management Information Systems (MIS) optimizes business processes through technology. Focuses on system analysis, project management, and organizational data flow.',
    type: 'database'
  },
  'API Integration': {
    title: 'SYSTEM CONNECTIVITY',
    text: 'Connecting applications to external ecosystems via REST and GraphQL. Ensuring smooth, efficient data exchange between your mobile app and various third-party services.',
    type: 'code'
  },
  // Issuer Explanations
  'Route Academy': {
    title: 'ROUTE ACADEMY',
    text: 'One of the leading programming training centers in Egypt. Route Academy is famous for its intensive coding bootcamps and practical training that bridges the gap between students and the tech industry.',
    type: 'business',
    link: 'https://www.facebook.com/share/14TJpKGwTA3/'
  },
  'Orb Scope Academy': {
    title: 'ORB SCOPE',
    text: 'A specialized technology academy focusing on advanced mobile development and software engineering training, providing students with the skills needed for global markets.',
    type: 'business',
    link: 'https://orbscope.com/'
  },
  'BUE': {
    title: 'BRITISH UNIVERSITY IN EGYPT',
    text: 'A top-tier university in Egypt providing British-style education. Their certifications in AI and Cybersecurity represent high academic standards and technical excellence.',
    type: 'business',
    link: 'https://www.bue.edu.eg/'
  },
  'Tahalab Academy': {
    title: 'TAHALAB ACADEMY',
    text: 'A creative academy that masters the art of motion design and visual storytelling. They empower designers to create world-class animations and digital content.',
    type: 'business',
    link: 'https://www.facebook.com/share/1HgYEcCvNZ/'
  }
};

export const CATEGORY_BRIEFS: Record<string, string> = {
  core: "The high-performance cross-platform stack used to build native mobile experiences.",
  backend: "Real-time data engines and cloud infrastructure that power robust digital solutions.",
  design: "The visual and interactive layer where aesthetics meet functionality through motion and UI.",
  other: "Holistic technical expertise ranging from web development to business systems and security."
};

export const PROJECTS: Project[] = [
  {
    id: 'sha-bus',
    title: 'Sha Bus App',
    description: 'Student transportation & booking system.',
    functionalDescription: 'A comprehensive mobility solution for students. It addresses the daily commute challenges by providing a reliable booking ecosystem with real-time feedback loops.',
    role: 'Full-stack Mobile Developer',
    timeline: 'Oct 2023 - Jan 2024',
    keyFeatures: [
      'Interactive Seat Map Selection',
      'Real-time Bus Tracking on Map',
      'QR Code Boarding Verification',
      'Automated Trip Notifications'
    ],
    techStack: ['Flutter', 'Firebase', 'Google Maps SDK', 'FCM'],
    tags: ['Flutter', 'Firebase', 'Google Maps'],
    image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'car-wash',
    title: 'On-Demand Car Washing App',
    description: 'Service booking and management platform.',
    functionalDescription: 'A dual-sided ecosystem consisting of a user-facing booking app and a service provider dashboard. It uses real-time synchronization to manage wash appointments and technician dispatching.',
    role: 'Lead UI/UX & Flutter Dev',
    timeline: 'May 2024 - Present',
    keyFeatures: [
      'Geo-fenced Technician Discovery',
      'Photo-based Work Proof (Before/After)',
      'Secure In-app Wallet System',
      'Wash Subscription Packages'
    ],
    techStack: ['Flutter', 'Cloud Firestore', 'Stripe API', 'Provider'],
    tags: ['Flutter', 'Real-time Tracking', 'Admin Panel'],
    image: 'https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'admin-dashboard',
    title: 'Sha Bus Control Center',
    description: 'Comprehensive administrative dashboard for the Sha Bus ecosystem.',
    functionalDescription: 'A specialized command center designed to manage Sha Bus user requests and bookings. It provides full control over driver identities, fleet numbering, and schedule adjustments.',
    role: 'Frontend System Architect',
    timeline: 'Feb 2024 - Apr 2024',
    keyFeatures: [
      'Fleet Management Heatmaps',
      'Real-time Booking Analytics',
      'Student Database Control',
      'Automated Financial Reporting'
    ],
    techStack: ['Flutter Web', 'Syncfusion Charts', 'Firebase Auth'],
    tags: ['Flutter Web', 'Management System', 'Real-time Control'],
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'driver-app',
    title: 'Sha Bus Driver App',
    description: 'Real-time student pickup and navigation tool for drivers.',
    functionalDescription: 'The operational tool for drivers to track student locations from Sha Bus bookings in real-time. It features an integrated map interface for locating students precisely at pickup points.',
    role: 'Mobile Engineer',
    timeline: 'Mar 2024 - May 2024',
    keyFeatures: [
      'Background Location Streaming',
      'Optimized Route Navigation',
      'Offline Student Logs',
      'Incident Reporting System'
    ],
    techStack: ['Flutter', 'Geolocator', 'Background Locator', 'Mapbox'],
    tags: ['Flutter', 'Maps & GPS', 'Logistics'],
    image: 'https://images.unsplash.com/photo-1512428559087-560fa5ceab42?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'ecommerce-app',
    title: 'E-Commerce Marketplace',
    description: 'A premium retail platform with advanced cart logic.',
    functionalDescription: 'Fully featured shopping experience with dynamic product categories, user wishlists, secure checkout simulations, and real-time inventory updates via Firebase.',
    role: 'Lead Developer',
    timeline: 'Mid 2023',
    keyFeatures: [
      'Advanced Multi-layer Filtering',
      'Dynamic Theming (Light/Dark)',
      'Optimized Image Caching',
      'Order Lifecycle Tracking'
    ],
    techStack: ['Flutter', 'GetX', 'REST API', 'CachedNetworkImage'],
    tags: ['Flutter', 'Firebase', 'Clean Architecture'],
    image: 'https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'movies-app',
    title: 'Movies & Cinema App',
    description: 'Advanced API-based movie discovery platform.',
    functionalDescription: 'Utilizes external APIs to provide a rich database of films. Includes advanced filtering, search capabilities, and a highly responsive layout focusing on visuals.',
    role: 'Solo Developer',
    timeline: 'Early 2022',
    keyFeatures: [
      'TMDB API Integration',
      'Movie Trailer Streaming',
      'Cast & Crew Deep-links',
      'Universal Search Engine'
    ],
    techStack: ['Flutter', 'Bloc/Cubit', 'Dio', 'Youtube Player'],
    tags: ['REST API', 'UI/UX', 'State Management'],
    image: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&q=80&w=800'
  }
];

export const SKILLS: Skill[] = [
  { name: 'Flutter', level: 95, category: 'core' },
  { name: 'Dart', level: 92, category: 'core' },
  { name: 'API Integration', level: 90, category: 'core' },
  { name: 'Firebase & Firestore', level: 85, category: 'backend' },
  { name: 'SQL & Databases', level: 80, category: 'backend' },
  { name: 'UI/UX Design (Figma)', level: 90, category: 'design' },
  { name: 'Motion Design', level: 85, category: 'design' },
  { name: 'HTML & CSS', level: 85, category: 'other' },
  { name: 'Cybersecurity Basics', level: 70, category: 'other' },
  { name: 'MIS & Accounting', level: 80, category: 'other' },
];

export const CERTIFICATIONS: Certification[] = [
  { name: 'Flutter Diploma', issuer: 'Route Academy', image: 'https://picsum.photos/200/200?random=11' },
  { name: 'Mobile App Development', issuer: 'Orb Scope Academy', image: 'https://picsum.photos/200/200?random=12' },
  { name: 'Cybersecurity Certificate', issuer: 'BUE', image: 'https://picsum.photos/200/200?random=13' },
  { name: 'Artificial Intelligence', issuer: 'BUE', image: 'https://picsum.photos/200/200?random=14' },
  { name: 'Motion Graphics', issuer: 'Tahalab Academy', image: 'https://picsum.photos/200/200?random=15' },
];

export const EDUCATION: Education[] = [
  {
    degree: 'Bachelor of Management Information Systems (MIS)',
    institution: 'El Shorouk Academy',
    period: '2021 — Expected 2025',
    description: 'Focused on bridging the gap between business management and information technology. Expertise in systems analysis, database design, and enterprise resource planning.'
  }
];

export const CATEGORY_ICONS = {
  core: <Smartphone className="w-6 h-6" />,
  backend: <Database className="w-6 h-6" />,
  design: <Palette className="w-6 h-6" />,
  other: <Cpu className="w-6 h-6" />,
};
