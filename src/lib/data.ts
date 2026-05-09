// ─── Shared type for rich-text segments ───────────────────────────────────
export interface TextSegment {
  text: string;
  highlight: boolean;
}

// ─── Hero roles (cycling animation) ────────────────────────────────────────
export const heroRoles = [
  'Frontend Engineer',
  'Angular Developer',
  'Next.js Developer',
  'Web3 Developer',
  'UI Developer'
];

export interface Experience {
  id: string;
  company: string;
  companyShort: string;
  role: string;
  type: 'Full-time' | 'Freelance' | 'Internship';
  period: string;
  duration: string;
  location: string;
  color: string;
  accentColor: string;
  responsibilities: string[];
  skills: string[];
}

export interface Project {
  id: string;
  name: string;
  description: string;
  longDescription: string;
  tech: string[];
  link?: string;
  github?: string;
  color: string;
}

export interface Skill {
  category: string;
  items: string[];
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  field: string;
  period: string;
  type: 'Bachelor' | 'Higher Secondary';
}

export const experiences: Experience[] = [
  {
    id: 'itonics',
    company: 'ITONICS — The Innovation OS',
    companyShort: 'ITONICS',
    role: 'Frontend Engineer',
    type: 'Full-time',
    period: 'Aug 2022 – Present',
    duration: '3+ years',
    location: 'Anamnagar, Kathmandu · On-site',
    color: '#1A1A1A',
    accentColor: '#C96442',
    responsibilities: [
      'Architected and delivered new features for a large-scale Innovation OS platform used by global enterprises',
      'Led frontend team initiatives, conducting code reviews and mentoring junior developers on Angular best practices',
      'Implemented comprehensive i18n (internationalization) translation support across the entire application',
      'Engineered dynamic email templates using React Email, streamlining enterprise notification workflows',
      'Authored unit tests with Jasmine Testing Framework and Karma Test Runner, achieving high coverage targets',
      'Collaborated cross-functionally with product managers, backend engineers, and UX designers'
    ],
    skills: [
      'Angular 14+',
      'TypeScript',
      'RxJS',
      'Jasmine',
      'Karma',
      'React Email',
      'SCSS'
    ]
  },
  {
    id: 'endless-domains',
    company: 'Endless Domains',
    companyShort: 'Endless Domains',
    role: 'Frontend Developer',
    type: 'Freelance',
    period: 'Feb 2022 – Jul 2022',
    duration: '6 months',
    location: 'Remote',
    color: '#2D2D2D',
    accentColor: '#6366F1',
    responsibilities: [
      'Integrated blockchain solutions into web applications using web3.js, ethers.js, and wagmi',
      'Built a seamless Web3 wallet connection flow supporting MetaMask and WalletConnect',
      'Developed modules to interact with smart contract functions directly from the frontend',
      'Implemented Next.js-based architecture with server-side rendering for optimized Web3 DApp performance',
      'Researched and adopted emerging Web3 patterns to deliver a polished decentralised user experience'
    ],
    skills: [
      'Next.js',
      'wagmi',
      'ethers.js',
      'web3.js',
      'TypeScript',
      'Blockchain'
    ]
  },
  {
    id: 'ekbana',
    company: 'EKbana Solutions Pte. Ltd',
    companyShort: 'EKbana',
    role: 'Cloud / Frontend Developer',
    type: 'Full-time',
    period: 'Aug 2020 – Dec 2021',
    duration: '1 yr 5 months',
    location: 'Bāgmatī, Nepal · Hybrid',
    color: '#374151',
    accentColor: '#10B981',
    responsibilities: [
      'Developed and maintained features for high-traffic eCommerce platforms built with Angular',
      'Pioneered Angular SSR (Server-Side Rendering) implementation, significantly boosting SEO and page load performance',
      'Worked closely with backend developers and UX leads to translate requirements into pixel-perfect UIs',
      'Optimised rendering pipelines and reduced time-to-interactive across multiple product lines',
      'Maintained and extended REST API integrations for dynamic product listing and checkout flows'
    ],
    skills: [
      'Angular',
      'Angular SSR',
      'TypeScript',
      'SCSS',
      'REST APIs',
      'eCommerce'
    ]
  },
  {
    id: 'itbridge',
    company: 'IT-Bridge Nepal',
    companyShort: 'IT-Bridge',
    role: 'Junior Angular Developer',
    type: 'Full-time',
    period: 'Jan 2020 – Jul 2020',
    duration: '7 months',
    location: 'Nepal',
    color: '#4B5563',
    accentColor: '#F59E0B',
    responsibilities: [
      'Built responsive web applications using Angular 7 following mobile-first design principles',
      'Developed reusable Angular components and services to accelerate feature delivery',
      'Collaborated with senior engineers to establish coding standards and component architecture',
      'Delivered multiple feature modules on time within an agile development workflow'
    ],
    skills: ['Angular 7', 'TypeScript', 'HTML5', 'CSS3', 'Mobile-first Design']
  },
  {
    id: 'suvidha',
    company: 'Suvidha Tech Pvt. Ltd.',
    companyShort: 'Suvidha Tech',
    role: 'Angular Developer',
    type: 'Internship',
    period: 'Nov 2017 – Feb 2018',
    duration: '4 months',
    location: 'Bāgmatī, Nepal · On-site',
    color: '#6B7280',
    accentColor: '#8B5CF6',
    responsibilities: [
      'Learned and applied Angular best practices within a real-world Enterprise Resource Planning (ERP) system',
      'Converted mobile-first design mockups into responsive Angular components for a Facility Management System',
      'Integrated third-party design assets and contributed to the visual polish of the product UI',
      'Gained foundational experience in enterprise software development and team workflows'
    ],
    skills: ['Angular', 'CSS', 'HTML5', 'ERP Systems', 'Responsive Design']
  }
];

export const projects: Project[] = [
  {
    id: 'itonics-os',
    name: 'ITONICS Innovation OS',
    description:
      'All-in-one enterprise innovation platform trusted by Toyota, Cisco, Siemens Energy, Dolby, and DB Schenker to turn scattered ideas into strategic impact.',
    longDescription:
      'A modular B2B SaaS Innovation Operating System used by global enterprises including Toyota, Cisco, Siemens Energy, and DB Schenker. The platform covers the full innovation lifecycle — from AI-powered trend & foresight radars and idea campaign management, to portfolio structuring, roadmapping, and executive reporting. Features include agentic AI (Prism) for automated strategy-alignment checks, customisable workflows and permission schemes, SSO/IdP integration, SOC 2 & ISO 27001 compliance, and real-time pipeline dashboards. Built with Angular 14+ featuring complex data visualisation, multi-language (i18n) support, and a sophisticated design system. Rated category leader by Gartner Peer Insights and Capterra.',
    tech: ['Angular 17', 'TypeScript', 'RxJS', 'SCSS', 'React Email', 'i18n'],
    link: 'https://www.itonics-innovation.com',
    color: '#C96442'
  },
  {
    id: 'endless-domains',
    name: 'Endless Domains',
    description:
      'Web3 digital identity platform to buy, register, and manage blockchain domains with lifetime ownership.',
    longDescription:
      'A one-stop Web3 digital identity marketplace enabling users to search, register, and manage decentralised domains across multiple blockchains (Ethereum, Solana, Arbitrum, Polygon, Binance Smart Chain). Key features include lifetime ownership with zero renewal fees, multi-wallet login (MetaMask, WalletConnect, Trust Wallet), a peer-to-peer marketplace for trading high-value domain names, unlimited free subdomains, domain parking for passive earnings, and integrations with ENS, Unstoppable Domains, Space ID, and Bonfida. Users can leverage their domain as a universal Web3 username — linking crypto wallets, social handles, and dApp identities in one censorship-resistant on-chain identity.',
    tech: [
      'Next.js',
      'wagmi',
      'ethers.js',
      'web3.js',
      'TypeScript',
      'Tailwind CSS'
    ],
    link: 'https://endlessdomains.io',
    color: '#6366F1'
  },
  {
    id: 'koklass',
    name: 'Koklass — eCommerce Platform',
    description:
      'Cloud-based mobile eCommerce platform enabling businesses to launch online stores with Android & iOS apps in under 15 days.',
    longDescription:
      'A full-featured, cloud-based eCommerce platform built for rapid go-live — offering website, Android, and iOS app generation from a single dashboard. Core capabilities include sales catalogue management, inventory & pricing, order management, delivery tracking, abandoned cart recovery, push notifications, Google AMP integration, and payment gateway support (eSewa, Khalti, IME Pay, Visa/Mastercard). Trusted by dozens of Nepal-based businesses including Farmshop KTM, Foodmood, and I Am The Gardener.',
    tech: [
      'Angular',
      'Angular SSR',
      'TypeScript',
      'SCSS',
      'REST API',
      'Google AMP'
    ],
    link: 'https://koklass.com',
    color: '#8B5CF6'
  },
  {
    id: 'farmshop',
    name: 'Farmshop KTM',
    description:
      "Online organic grocery platform launched during Nepal's 2020 lockdown — delivering fresh produce, dairy, artisanal goods, and specialty items next-day across Kathmandu.",
    longDescription:
      'A conscious-lifestyle eCommerce platform connecting Kathmandu consumers with local farmers and specialty producers across Nepal. Built with Angular SSR for SEO-critical product pages, it features 10+ product categories (Fresh Produce, Dairy & Eggs, Bakery, Health & Wellness, Vegan, Beverages, Meat), multi-location delivery (Jhamsikhel, Maharajgunj, Boudha), free shipping on orders over Rs. 1500 within the Ring Road, free 24-hour returns, and multiple payment modes (eSewa, QR, Card on Delivery, COD). Includes a companion mobile app on Google Play & App Store. Powered by EKbana Solutions.',
    tech: ['Angular', 'Angular SSR', 'TypeScript', 'SCSS', 'REST API'],
    link: 'https://farmshopktm.com',
    color: '#10B981'
  }
];

export const skills: Skill[] = [
  {
    category: 'Core Frameworks',
    items: ['Angular 2–17', 'Next.js']
  },
  {
    category: 'Languages',
    items: ['TypeScript', 'JavaScript (ES6+)', 'HTML5', 'CSS3 / SCSS']
  },
  {
    category: 'State & Reactivity',
    items: ['RxJS', 'NgRx', 'Signals']
  },
  {
    category: 'Web3 & Blockchain',
    items: ['wagmi', 'ethers.js', 'web3.js', 'MetaMask']
  },
  {
    category: 'Testing',
    items: ['Jasmine', 'Karma', 'Jest']
  },
  {
    category: 'Tools & Ecosystem',
    items: ['React Email', 'Tailwind CSS', 'Git', 'Figma', 'Storybook']
  }
];

export const education: Education[] = [
  {
    id: 'bachelors',
    institution: "St. Xavier's College, Maitighar",
    degree: "Bachelor's in Information Management",
    field: 'Information Technology',
    period: '2016 – 2021',
    type: 'Bachelor'
  },
  {
    id: 'highschool',
    institution: 'Molihss',
    degree: '+2',
    field: 'Management',
    period: '2014 – 2016',
    type: 'Higher Secondary'
  }
];

export const social = {
  linkedin: 'https://www.linkedin.com/in/shreeya-shakya-9aa9741b4',
  github: 'https://github.com/shreeya-shakya',
  email: 'shakya.shreeya98@gmail.com'
};

// ─── About section data ────────────────────────────────────────────────────
export const aboutStats = [
  { end: 4, suffix: '+', label: 'Years experience', sub: 'Since 2020' },
  { end: 5, suffix: '', label: 'Companies', sub: 'FT + Freelance' },
  { end: 10, suffix: '+', label: 'Projects shipped', sub: 'Production grade' },
  {
    end: 3,
    suffix: '',
    label: 'Frameworks mastered',
    sub: 'Angular, Next, React'
  }
];

export const aboutHighlights = [
  { icon: '⚡', label: 'Performance' },
  { icon: '♿', label: 'Accessibility' },
  { icon: '🎨', label: 'Pixel-perfect' },
  { icon: '🔗', label: 'Web3 Ready' }
];

export const meta = {
  name: 'Shreeya Shakya',
  title: 'Frontend Engineer',
  tagline: 'Crafting pixel-perfect, high-performance web experiences.',
  bio: "I'm a frontend engineer with 4+ years of experience specialising in Angular and Next.js. I build scalable, accessible, and visually refined products — from enterprise SaaS platforms to Web3 DApps — always at the intersection of clean code and great design.",
  location: 'Kathmandu, Nepal',
  yearsOfExperience: 4,
  projectsBuilt: 10,
  companiesWorked: 5,

  // Hero section
  heroTagline: [
    {
      text: '4+ years crafting pixel-perfect, high-performance web experiences — from ',
      highlight: false
    },
    { text: 'enterprise Angular SaaS', highlight: true },
    { text: ' to ', highlight: false },
    { text: 'Web3 DApps', highlight: true },
    { text: ' and ', highlight: false },
    { text: 'Next.js platforms', highlight: true },
    { text: '.', highlight: false }
  ] as TextSegment[],

  // About section — second bio paragraph
  aboutDetailBio: [
    {
      text: "I've spent the last 4+ years in the trenches of frontend development — leading feature development at ",
      highlight: false
    },
    { text: 'ITONICS', highlight: true },
    { text: ', building Web3 DApps with ', highlight: false },
    { text: 'wagmi & ethers.js', highlight: true },
    { text: ', and shipping SSR-powered eCommerce at ', highlight: false },
    { text: 'EKbana Solutions', highlight: true },
    {
      text: '. My speciality is Angular (2–17) and Next.js, with a keen eye for clean code and delightful UX.',
      highlight: false
    }
  ] as TextSegment[],

  // Experience section
  experienceHeading: 'My journey so far',
  experienceSubtitle:
    '4+ years building across enterprise SaaS, Web3, and eCommerce — hover each card to see what I accomplished.',

  // SEO / Open Graph
  seoTitle: 'Shreeya Shakya — Frontend Engineer',
  seoDescription:
    'Frontend Engineer with 4+ years of experience specialising in Angular, Next.js, and Web3. Based in Kathmandu, Nepal.',
  seoKeywords: [
    'Frontend Engineer',
    'Angular',
    'Next.js',
    'TypeScript',
    'React',
    'Web3',
    'Nepal'
  ]
};
