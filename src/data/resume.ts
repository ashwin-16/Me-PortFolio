export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  type: string;
  location: string;
  summary: string;
  bullets: string[];
  stack: string[];
}

export type ProjectCategory =
  | 'All'
  | 'Enterprise & B2B'
  | 'Business & Travel'
  | 'Mobile'
  | 'AI & IoT';

export type ProjectMockupType =
  | 'gold-loan'
  | 'healthcare'
  | 'tourapp'
  | 'smartbiz'
  | 'hrms'
  | 'accidenteye';

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'All'>;
  scope: string;
  description: string;
  highlights: string[];
  metrics: { label: string; value: string }[];
  tech: string[];
  mockupType: ProjectMockupType;
  accentGradient: string;
  badgeColor: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  subtitle: string;
  items: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  gpa: string;
  distinction?: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
}

export const PROFILE = {
  name: 'Ashwin Kumar S',
  shortName: 'Ashwin',
  title: 'Full Stack Software Engineer',
  tagline: '.NET • Angular • React',
  location: 'Dubai, UAE',
  availability: 'Available Immediately',
  phone: '+971 58 827 4710',
  phoneHref: 'tel:+971588274710',
  email: 'ashwinskumar28406@gmail.com',
  emailHref: 'mailto:ashwinskumar28406@gmail.com',
  linkedinLabel: 'linkedin.com/in/ashwin-kumar-s-16ask',
  linkedinUrl: 'https://www.linkedin.com/in/ashwin-kumar-s-16ask/',
  githubLabel: 'github.com/ashwin-16',
  githubUrl: 'https://github.com/ashwin-16',
  portraitUrl: './images/ashwin-photo.png',
  navAvatarUrl: './images/ashwin-photo.png',
  avatarUrl: './images/ashwin-avatar.png',
  summary:
    'Software Engineer with 3 years of software development experience building enterprise web and mobile applications, financial platforms, and B2B business solutions. Skilled in Angular, React, TypeScript, ASP.NET Core Web API, C#, and SQL Server, with experience in REST API development and integration, database operations, authentication, role-based access control, and CI/CD deployments. Experienced in independently delivering frontend modules, supporting backend development, and resolving production issues in Agile teams. Available to join immediately.',
  stats: [
    { label: 'Experience', value: '3 Years', note: 'Enterprise & Startup' },
    { label: 'Core Stack', value: '.NET + Angular', note: 'React & React Native' },
    { label: 'Academic Rank', value: '5th Rank', note: 'MCA • 8.64 / 10 GPA' },
    { label: 'Location', value: 'Dubai, UAE', note: 'Immediate Joiner' },
  ],
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'programming',
    title: 'Programming Languages',
    subtitle: 'Core application & systems languages',
    items: ['C#', 'TypeScript', 'JavaScript', 'Python', 'C++', 'HTML5', 'CSS3'],
  },
  {
    id: 'frontend',
    title: 'Frontend & Mobile UI',
    subtitle: 'Component architecture & responsive interfaces',
    items: [
      'Angular 12 / 18',
      'React.js',
      'React Native',
      'Tailwind CSS',
      'Bootstrap',
      'Responsive UI',
      'Reusable Components',
    ],
  },
  {
    id: 'backend',
    title: 'Backend & APIs',
    subtitle: 'Secure, scalable service layers',
    items: [
      'ASP.NET Core Web API',
      'REST API Development & Integration',
      'JWT Authentication',
      'Role-Based Access Control (RBAC)',
    ],
  },
  {
    id: 'databases',
    title: 'Databases & Cloud',
    subtitle: 'Data modeling & real-time sync',
    items: [
      'SQL Server',
      'MySQL',
      'Stored Procedures',
      'Triggers',
      'Database Design',
      'Firebase',
    ],
  },
  {
    id: 'ai-iot',
    title: 'AI, ML & IoT',
    subtitle: 'Applied ML pipelines & hardware telemetry',
    items: [
      'TensorFlow',
      'pandas',
      'NumPy',
      'Google Colab',
      'Kaggle',
      'Prompt Engineering',
      'AI-Assisted Development',
      'IoT Sensors',
    ],
  },
  {
    id: 'data',
    title: 'Data & Reporting',
    subtitle: 'Operational analytics & validation',
    items: [
      'Power BI',
      'Microsoft Excel (Reports, Trackers, Dashboards)',
      'Data Collection & Validation',
    ],
  },
  {
    id: 'tools',
    title: 'DevOps, Tools & Practices',
    subtitle: 'Delivery pipelines & design-to-code workflows',
    items: [
      'Azure DevOps',
      'Docker',
      'Git',
      'GitHub',
      'Postman',
      'SSMS',
      'Jira',
      'Figma',
      'Android Studio',
      'Agile / Scrum',
      'CI/CD',
    ],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'virtuosoft-se',
    role: 'Software Engineer',
    company: 'Virtuosoft Technologies',
    period: 'March 2024 – October 2026',
    type: 'Full-Time',
    location: 'Enterprise B2B Products',
    summary:
      'Owned end-to-end frontend modules and supported ASP.NET Core Web API & SQL Server development across B2B financial, healthcare, tour, and business management platforms.',
    bullets: [
      'Developed and maintained enterprise applications using Angular, TypeScript, ASP.NET Core Web API, C#, and SQL Server.',
      'Independently delivered frontend modules for a B2B financial/loan management platform, covering customer onboarding, loan processing, approvals, disbursement, repayment, and closure workflows.',
      'Contributed to a comprehensive B2B healthcare management system covering customer records, hospital bookings, appointment scheduling, token generation, and staff HRMS workflows.',
      'Implemented dynamic forms and field validations, integrated REST APIs, and supported authentication and role-based access control.',
      'Built responsive business interfaces for inventory, purchasing, sales, delivery, and approval workflows.',
      'Worked with SQL Server queries, stored procedures, database operations, and backend API enhancements.',
      'Supported production bug fixes, performance improvements, Docker-based deployments, and Azure DevOps CI/CD pipelines in an Agile environment.',
    ],
    stack: [
      'Angular 18',
      'TypeScript',
      'ASP.NET Core Web API',
      'C#',
      'SQL Server',
      'Docker',
      'Azure DevOps',
      'RBAC',
    ],
  },
  {
    id: 'virtuosoft-intern',
    role: 'Software Developer Intern',
    company: 'Virtuosoft Technologies',
    period: '6 Months',
    type: 'Internship',
    location: 'Enterprise Web Team',
    summary:
      'Built foundational full-stack skills across Angular UI workflows, ASP.NET Web API endpoints, and SQL Server stored procedures.',
    bullets: [
      'Contributed to enterprise web application development using Angular, TypeScript, ASP.NET Web API, and SQL Server.',
      'Developed SQL queries and stored procedures, and supported database operations for application requirements.',
      'Assisted with REST API development, authentication, role-based access control, deployment, and environment configuration.',
    ],
    stack: ['Angular', 'TypeScript', 'ASP.NET Web API', 'SQL Server', 'REST APIs', 'RBAC'],
  },
  {
    id: 'startup-ai',
    role: 'AI System Developer',
    company: 'Startup Company (Freelance Project)',
    period: '6 Months',
    type: 'Freelance',
    location: 'IoT & Applied ML',
    summary:
      'Engineered AccidentEye — an end-to-end IoT + ML driver drowsiness detection and real-time smartphone accident alert system.',
    bullets: [
      'Built AccidentEye, a driver drowsiness detection and accident alert system integrating IoT sensors with a smartphone alert application.',
      'Developed device-side logic in C++ for IoT sensors and built the Android application using Android Studio.',
      'Integrated Firebase to deliver real-time system alerts to the smartphone.',
      'Trained and evaluated machine learning models using pandas, NumPy, and TensorFlow in Google Colab, with datasets sourced from Kaggle.',
    ],
    stack: ['Python', 'TensorFlow', 'pandas', 'NumPy', 'C++', 'IoT Sensors', 'Android Studio', 'Firebase'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'gold-loan',
    title: 'Gold Loan Management Platform',
    subtitle: 'B2B Financial Application',
    category: 'Enterprise & B2B',
    scope: 'Independent Frontend Ownership • Production',
    description:
      'Independently handled frontend development for a financial application covering customer onboarding, loan processing, approvals, disbursement, repayment, and closure. Built Angular 18 and TypeScript interfaces, integrated backend APIs, and implemented configurable dynamic fields and validations driven by API/database configuration. Supported Docker and Azure Pipelines deployments.',
    highlights: [
      'Full loan lifecycle UI: KYC onboarding, valuation, multi-level approvals, disbursement, repayment & closure',
      'Schema-driven dynamic forms & validation rules powered directly by API & SQL Server configuration',
      'Role-based access guards, audit-ready workflows, Docker & Azure DevOps CI/CD deployment support',
    ],
    metrics: [
      { label: 'Workflows', value: '6 Core Stages' },
      { label: 'Form Engine', value: 'API-Driven' },
      { label: 'Delivery', value: 'Docker + Azure' },
    ],
    tech: ['Angular 18', 'TypeScript', 'ASP.NET Core Web API', 'SQL Server', 'Docker', 'Azure Pipelines'],
    mockupType: 'gold-loan',
    accentGradient: 'from-amber-500/15 via-orange-500/10 to-indigo-500/15',
    badgeColor: 'bg-amber-500/12 text-amber-700 dark:text-amber-300 border-amber-500/25',
  },
  {
    id: 'healthcare',
    title: 'Healthcare Management System',
    subtitle: 'B2B Healthcare Operations & HRMS Platform',
    category: 'Enterprise & B2B',
    scope: 'B2B Healthcare • Bookings, Tokens & Staff HRMS',
    description:
      'Contributed to the development and maintenance of a comprehensive B2B healthcare management system covering customer management, hospital bookings, appointment scheduling, token generation, and staff HRMS modules. Developed responsive frontend interfaces, integrated REST APIs, and collaborated with development and QA teams for reliable daily operations.',
    highlights: [
      'Contributed to the development and maintenance of a comprehensive B2B healthcare management system covering customer management, hospital bookings, appointment scheduling, token generation, and staff HRMS modules.',
      'Developed responsive frontend interfaces and integrated REST APIs to support healthcare business workflows and daily operations.',
      'Implemented and maintained modules for customer records, hospital booking management, token management, and employee administration.',
      'Worked on business workflow implementation, requirement understanding, application enhancements, and issue resolution.',
      'Supported application testing, bug fixing, and coordination with development and QA teams to ensure reliable system functionality.',
    ],
    metrics: [
      { label: 'Modules', value: '5 Core Pillars' },
      { label: 'Queue Flow', value: 'Token System' },
      { label: 'Quality', value: 'QA & REST Sync' },
    ],
    tech: ['Responsive UI', 'REST APIs', 'Hospital Bookings', 'Token Generation', 'Staff HRMS', 'QA & Bug Fixing'],
    mockupType: 'healthcare',
    accentGradient: 'from-teal-500/15 via-emerald-500/10 to-sky-500/15',
    badgeColor: 'bg-teal-500/12 text-teal-700 dark:text-teal-300 border-teal-500/25',
  },
  {
    id: 'tourapp-uae',
    title: 'TourApp UAE',
    subtitle: 'B2B Tour Management Application',
    category: 'Business & Travel',
    scope: 'Dubai B2B Travel Platform • Figma to Angular',
    description:
      'Developed the frontend for a Dubai-based tour management platform supporting products, destinations, bookings, and pricing. Built responsive Angular interfaces, translated Figma designs into UI components, integrated REST APIs, and implemented authentication guards and lazy-loaded modules.',
    highlights: [
      'Pixel-accurate translation of Figma prototypes into modular, responsive Angular components',
      'Lazy-loaded feature modules and authentication route guards for optimal initial bundle performance',
      'Unified B2B catalog for UAE destinations, tour packages, dynamic pricing tiers, and bookings',
    ],
    metrics: [
      { label: 'Market', value: 'Dubai, UAE' },
      { label: 'Architecture', value: 'Lazy Modules' },
      { label: 'Design Sync', value: 'Figma → UI' },
    ],
    tech: ['Angular', 'TypeScript', 'REST APIs', 'Auth Guards', 'Figma', 'Responsive UI'],
    mockupType: 'tourapp',
    accentGradient: 'from-sky-500/15 via-cyan-500/10 to-indigo-500/15',
    badgeColor: 'bg-sky-500/12 text-sky-700 dark:text-sky-300 border-sky-500/25',
  },
  {
    id: 'smartbiz',
    title: 'SmartBiz',
    subtitle: 'B2B Business Management Application',
    category: 'Enterprise & B2B',
    scope: 'Full-Stack ERP Workflows • Angular + .NET',
    description:
      'Developed business management features for inventory, purchasing, sales, delivery, and approval workflows using Angular 18, TypeScript, Bootstrap, ASP.NET Web API, and SQL Server.',
    highlights: [
      'Streamlined stock visibility, purchase orders, sales billing, and dispatch tracking in one interface',
      'Multi-step approval workflows wired to ASP.NET Web API endpoints and SQL Server stored procedures',
      'Responsive enterprise tables and operational trackers built with Angular 18 and Bootstrap',
    ],
    metrics: [
      { label: 'Modules', value: '5 ERP Pillars' },
      { label: 'Backend', value: 'ASP.NET API' },
      { label: 'Database', value: 'SQL Server' },
    ],
    tech: ['Angular 18', 'TypeScript', 'Bootstrap', 'ASP.NET Web API', 'SQL Server'],
    mockupType: 'smartbiz',
    accentGradient: 'from-indigo-500/15 via-violet-500/10 to-fuchsia-500/10',
    badgeColor: 'bg-indigo-500/12 text-indigo-700 dark:text-indigo-300 border-indigo-500/25',
  },
  {
    id: 'hrms-mobile',
    title: 'HRMS Mobile Application',
    subtitle: 'Cross-Platform Employee Attendance App',
    category: 'Mobile',
    scope: 'React Native • Geolocation Attendance',
    description:
      'Developed a cross-platform employee attendance application using React Native, including location-based employee tracking.',
    highlights: [
      'Cross-platform iOS & Android mobile experience built on a unified React Native codebase',
      'Geolocation-verified employee check-in / check-out attendance logging',
      'Clean mobile-first status cards for shift hours, attendance history, and location status',
    ],
    metrics: [
      { label: 'Platform', value: 'iOS & Android' },
      { label: 'Framework', value: 'React Native' },
      { label: 'Feature', value: 'GPS Tracking' },
    ],
    tech: ['React Native', 'JavaScript', 'TypeScript', 'Geolocation', 'REST APIs'],
    mockupType: 'hrms',
    accentGradient: 'from-emerald-500/15 via-teal-500/10 to-cyan-500/10',
    badgeColor: 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border-emerald-500/25',
  },
  {
    id: 'accidenteye',
    title: 'AccidentEye',
    subtitle: 'Driver Drowsiness Detection & Accident Alert System',
    category: 'AI & IoT',
    scope: 'Freelance Startup Project • ML + IoT + Android',
    description:
      'IoT and machine learning system designed to detect driver drowsiness and send accident alerts to a smartphone. Built with IoT sensors, C++, Android Studio, and Firebase; machine learning models trained using pandas, NumPy, TensorFlow, Google Colab, and Kaggle datasets.',
    highlights: [
      'Embedded C++ sensor acquisition logic paired with real-time drowsiness classification models',
      'TensorFlow, pandas, and NumPy model training pipeline built in Google Colab on Kaggle datasets',
      'Instant Firebase push alerts to a custom Android Studio companion smartphone application',
    ],
    metrics: [
      { label: 'ML Stack', value: 'TensorFlow' },
      { label: 'Edge Logic', value: 'C++ IoT' },
      { label: 'Alerting', value: 'Firebase Live' },
    ],
    tech: ['TensorFlow', 'Python', 'pandas', 'NumPy', 'C++', 'IoT Sensors', 'Android Studio', 'Firebase'],
    mockupType: 'accidenteye',
    accentGradient: 'from-rose-500/15 via-orange-500/10 to-amber-500/10',
    badgeColor: 'bg-rose-500/12 text-rose-700 dark:text-rose-300 border-rose-500/25',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'Master of Computer Applications (MCA)',
    institution: 'Saintgits College of Engineering, KTU',
    period: '2022 – 2024',
    gpa: 'GPA: 8.64 / 10',
    distinction: 'Fifth Rank Holder, 2024',
  },
  {
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: "St. Berchman's College, MGU",
    period: '2019 – 2022',
    gpa: 'GPA: 8.29 / 10',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'Data Analytics Course',
    issuer: 'Simplilearn',
  },
  {
    title: 'Introduction to Cybersecurity Tools and Cyber Attacks',
    issuer: 'Coursera',
  },
];

