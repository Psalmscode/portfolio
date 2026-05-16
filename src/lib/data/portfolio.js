export const person = {
  name:      'Moses Iyanu Samson',
  alias:     'WonderDev',
  role:      'Fullstack Developer',
  tagline:   'Building complete products — from database to deployment.',
  email:     'moses@wonderdev.io',
  location:  'Nigeria 🌍',
  available: true,
  bio: [
    "I'm Moses — a fullstack developer who builds complete, production-grade products end-to-end. From designing relational schemas and crafting REST/GraphQL APIs to shipping polished, animated frontends — I own the whole stack.",
    "Over 4+ years I've shipped SaaS platforms, real-time apps, e-commerce systems, and open-source tools used by real teams. I don't just build features; I architect systems that scale.",
    "I go by WonderDev because I believe software should make people stop and wonder. That standard applies everywhere — the API design, the database model, the UI interaction, the deployment pipeline."
  ],
  stats: [
    { num: '4+',   label: 'Years building'     },
    { num: '30+',  label: 'Products shipped'    },
    { num: '50k+', label: 'Users served'        },
    { num: '99.9%', label: 'Uptime maintained' },
  ],
  socials: [
    { label: 'GitHub',   url: 'https://github.com/wonderdev',      icon: 'github'         },
    { label: 'Twitter',  url: 'https://twitter.com/wonderdev',     icon: 'brand-twitter'  },
    { label: 'LinkedIn', url: 'https://linkedin.com/in/wonderdev', icon: 'brand-linkedin' },
    { label: 'Dribbble', url: 'https://dribbble.com/wonderdev',    icon: 'brand-dribbble' },
  ]
};

export const projects = [
  {
    id: 'wonder-ui',
    title: 'WonderUI',
    category: 'Open Source',
    tags: ['open-source', 'web'],
    description: 'A fullstack-ready Svelte component library with 70+ accessible components, a built-in Express API mock server for development, and a live playground. Powers production apps at 8+ companies.',
    tech: ['Svelte', 'TypeScript', 'Node.js', 'Express', 'Vitest', 'Storybook'],
    year: '2024',
    status: 'Live',
    gradient: 'linear-gradient(135deg, #00dc82 0%, #00a862 100%)',
    github: 'https://github.com/wonderdev/wonder-ui',
    demo: 'https://wonderui.dev',
    highlights: [
      '70+ accessible components (WCAG 2.1 AA)',
      'Built-in mock API server for dev',
      '1.8kb gzipped core bundle',
      'Full Figma design kit included'
    ]
  },
  {
    id: 'pulse-crm',
    title: 'Pulse CRM',
    category: 'SaaS',
    tags: ['web', 'fullstack'],
    description: 'A full-stack CRM platform — PostgreSQL schema, REST API, real-time WebSocket layer, and animated React dashboard. Used by a 40-person sales team. Cut reporting time by 65%.',
    tech: ['SvelteKit', 'Node.js', 'PostgreSQL', 'Redis', 'Socket.io', 'Docker'],
    year: '2024',
    status: 'Live',
    gradient: 'linear-gradient(135deg, #7c3aed 0%, #a855f7 100%)',
    github: 'https://github.com/wonderdev/pulse-crm',
    demo: 'https://pulsecrm.app',
    highlights: [
      'Multi-tenant PostgreSQL architecture',
      'Real-time WebSocket presence layer',
      'Redis job queue for async tasks',
      'Dockerised — one-command deploy'
    ]
  },
  {
    id: 'chartly',
    title: 'Chartly',
    category: 'Data Viz',
    tags: ['web', 'fullstack'],
    description: 'Fullstack data visualization tool. Node.js API handles CSV/JSON parsing and transformation, while the Svelte frontend renders GPU-accelerated interactive charts. Processes 500k+ rows.',
    tech: ['Svelte', 'Node.js', 'Express', 'D3.js', 'PostgreSQL', 'AWS S3'],
    year: '2023',
    status: 'Live',
    gradient: 'linear-gradient(135deg, #0ea5e9 0%, #06b6d4 100%)',
    github: 'https://github.com/wonderdev/chartly',
    demo: 'https://chartly.io',
    highlights: [
      'Streams 500k+ row datasets via Node.js',
      '12 chart types with D3 animations',
      'File uploads to AWS S3',
      'Export to SVG / PNG / PDF'
    ]
  },
  {
    id: 'inkflow',
    title: 'InkFlow',
    category: 'AI App',
    tags: ['web', 'fullstack', 'ai'],
    description: 'Fullstack AI writing studio. Python FastAPI backend handles LLM inference and user history, while a SvelteKit frontend delivers a distraction-free editor with live AI suggestions. 8k+ daily users.',
    tech: ['SvelteKit', 'Python', 'FastAPI', 'PostgreSQL', 'OpenAI', 'Redis'],
    year: '2023',
    status: 'Live',
    gradient: 'linear-gradient(135deg, #f59e0b 0%, #ef4444 100%)',
    github: 'https://github.com/wonderdev/inkflow',
    demo: 'https://inkflow.app',
    highlights: [
      'FastAPI backend with streaming LLM responses',
      'Per-user writing style fine-tuning',
      '8k+ daily active writers',
      'Supports 30+ languages'
    ]
  },
  {
    id: 'novu-store',
    title: 'Novu Store',
    category: 'E-Commerce',
    tags: ['web', 'fullstack'],
    description: 'Full-stack e-commerce platform. Custom Node.js/Express backend with Stripe payments, inventory management, order fulfilment, and a SvelteKit storefront with 3D product previews and AR try-on.',
    tech: ['SvelteKit', 'Node.js', 'MongoDB', 'Stripe', 'Three.js', 'Redis'],
    year: '2023',
    status: 'Live',
    gradient: 'linear-gradient(135deg, #ff6b35 0%, #f43f5e 100%)',
    github: 'https://github.com/wonderdev/novu-store',
    demo: 'https://novustore.com',
    highlights: [
      'Custom checkout with Stripe integration',
      'MongoDB product + inventory schema',
      'Three.js 3D product visualisation',
      '3× conversion rate improvement'
    ]
  }
];

export const skills = [
  // Frontend
  { id: 'svelte',     label: 'Svelte',      category: 'frontend',   level: 5, x: 22, y: 30 },
  { id: 'react',      label: 'React',       category: 'frontend',   level: 5, x: 12, y: 44 },
  { id: 'typescript', label: 'TypeScript',  category: 'frontend',   level: 5, x: 32, y: 44 },
  { id: 'html',       label: 'HTML5',       category: 'frontend',   level: 5, x: 8,  y: 57 },
  { id: 'css',        label: 'CSS3',        category: 'frontend',   level: 5, x: 22, y: 57 },
  // Backend
  { id: 'node',       label: 'Node.js',     category: 'backend',    level: 5, x: 52, y: 25 },
  { id: 'express',    label: 'Express',     category: 'backend',    level: 5, x: 64, y: 18 },
  { id: 'python',     label: 'Python',      category: 'backend',    level: 4, x: 74, y: 26 },
  { id: 'fastapi',    label: 'FastAPI',     category: 'backend',    level: 4, x: 82, y: 18 },
  { id: 'graphql',    label: 'GraphQL',     category: 'backend',    level: 4, x: 78, y: 34 },
  { id: 'php',        label: 'PHP',         category: 'backend',    level: 4, x: 64, y: 34 },
  // Database
  { id: 'postgres',   label: 'PostgreSQL',  category: 'database',   level: 5, x: 58, y: 50 },
  { id: 'mongo',      label: 'MongoDB',     category: 'database',   level: 4, x: 70, y: 44 },
  { id: 'redis',      label: 'Redis',       category: 'database',   level: 4, x: 80, y: 50 },
  { id: 'prisma',     label: 'Prisma',      category: 'database',   level: 4, x: 68, y: 57 },
  // DevOps
  { id: 'docker',     label: 'Docker',      category: 'devops',     level: 4, x: 42, y: 70 },
  { id: 'aws',        label: 'AWS',         category: 'devops',     level: 3, x: 54, y: 76 },
  { id: 'ci',         label: 'CI/CD',       category: 'devops',     level: 4, x: 66, y: 70 },
  { id: 'nginx',      label: 'Nginx',       category: 'devops',     level: 3, x: 78, y: 64 },
  // Tooling
  { id: 'git',        label: 'Git',         category: 'tooling',    level: 5, x: 12, y: 72 },
  { id: 'vite',       label: 'Vite',        category: 'tooling',    level: 5, x: 24, y: 78 },
  { id: 'vitest',     label: 'Vitest',      category: 'tooling',    level: 4, x: 36, y: 84 },
  { id: 'figma',      label: 'Figma',       category: 'tooling',    level: 4, x: 8,  y: 84 },
];

export const skillConnections = [
  ['svelte','typescript'],['svelte','css'],['svelte','node'],['svelte','vite'],
  ['react','typescript'],['react','css'],
  ['html','css'],['typescript','node'],['typescript','graphql'],
  ['node','express'],['node','postgres'],['node','mongo'],['node','redis'],
  ['express','postgres'],['express','mongo'],['python','fastapi'],
  ['fastapi','postgres'],
  ['php','postgres'],['php','mongo'],['php','mysql'],['graphql','node'],['postgres','prisma'],
  ['mongo','redis'],['docker','node'],['docker','nginx'],['aws','docker'],
  ['ci','docker'],['vite','svelte'],['vitest','svelte'],['git','ci'],
];

export const experience = [
  {
    role: 'Lead Fullstack Engineer',
    company: 'DevSpark Technologies',
    period: '2023 – Present',
    description: 'Architecting and leading development of a multi-tenant SaaS platform. Designed the PostgreSQL schema, built the Node.js microservices layer, and led a team of 6 engineers on the SvelteKit frontend.',
    hash: 'w0nd3r1',
    type: 'work'
  },
  {
    role: 'Fullstack Developer',
    company: 'Codebridge Africa',
    period: '2022 – 2023',
    description: 'Built end-to-end web products for funded African startups — REST APIs, database design, and frontend. Shipped 8 products with Node.js backends and React/Svelte frontends.',
    hash: 'iy4nu02',
    type: 'work'
  },
  {
    role: 'Frontend Developer → Fullstack',
    company: 'Nexus Creative Studio',
    period: '2020 – 2022',
    description: 'Started as a frontend developer and transitioned to fullstack after self-studying backend engineering. Delivered 20+ projects with Express APIs, PostgreSQL databases, and Svelte frontends.',
    hash: 's4ms0n3',
    type: 'work'
  },
  {
    role: 'BSc Computer Science',
    company: 'Federal University of Technology',
    period: '2016 – 2020',
    description: "Second class upper honours. Thesis on distributed web architecture. Founded 'CodeCraft' — the university's first fullstack engineering club, now 300+ members strong.",
    hash: 'c0de000',
    type: 'education'
  }
];
