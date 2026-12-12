export interface ContactConfig {
  /** Set your real email address here to activate mailto links */
  email: string;
  /** Set your real LinkedIn profile URL here */
  linkedinUrl: string;
  /** Set your real GitHub profile URL here */
  githubUrl: string;
  /** Set your real WhatsApp number in international format without +, e.g. "9198XXXXXXXX" */
  whatsappNumber: string;
}

export interface SiteConfig {
  name: string;
  role: string;
  experienceYears: string;
  location: string;
  locationShort: string;
  timezone: string;
  availability: {
    status: string;
    available: boolean;
  };
  seo: {
    title: string;
    description: string;
    canonicalUrl: string;
    ogImage: string;
  };
  hero: {
    eyebrow: string;
    headlinePrefix: string;
    headlineEmphasis: string;
    headlineSuffix: string;
    description: string;
    secondaryNote: string;
    primaryCta: string;
    secondaryCta: string;
    /** Path to your real portrait image in /public (e.g. "/images/sushant-portrait.webp"). Leave empty for editorial placeholder. */
    portraitImage: string;
    portraitAlt: string;
  };
  profile: {
    label: string;
    heading: string;
    description: string[];
    currentlyLabel: string;
    currentlyTitle: string;
    currentlyDetail: string;
    highlights: {
      value: number | null;
      suffix: string;
      displayText?: string;
      label: string;
      sublabel: string;
    }[];
  };
  about: {
    label: string;
    heading: string;
    paragraphs: string[];
    principles: {
      number: string;
      title: string;
      description: string;
    }[];
  };
  process: {
    label: string;
    heading: string;
    steps: {
      number: string;
      title: string;
      summary: string;
    }[];
  };
  contact: {
    heading: string;
    description: string;
    ctaLabel: string;
    locationLabel: string;
    links: ContactConfig;
  };
  footer: {
    copyright: string;
    tagline: string;
  };
}

export const siteConfig: SiteConfig = {
  name: 'Sushant Jadhav',
  role: 'Senior Full-Stack Developer / Technical Consultant',
  experienceYears: '10+ Years',
  location: 'Based in India · Working globally',
  locationShort: 'India · Available globally',
  timezone: 'Asia/Kolkata',
  availability: {
    status: 'Available for select consulting projects.',
    available: true,
  },
  seo: {
    title: 'Sushant Jadhav — Senior Full-Stack Developer & Technical Consultant',
    description:
      'Full-stack developer with 10+ years of experience building business platforms, SaaS applications, e-commerce experiences and custom software solutions.',
    canonicalUrl: 'https://sushantjadhav.dev',
    ogImage: '/og-image.svg',
  },
  hero: {
    eyebrow: 'SUSHANT JADHAV',
    headlinePrefix: 'I turn business ideas into ',
    headlineEmphasis: 'digital products',
    headlineSuffix: ' that actually work.',
    description:
      '10+ years of building digital experiences, business platforms and software products — from the first idea to production.',
    secondaryNote:
      'From understanding business requirements and designing application architecture to developing, integrating and deploying production-ready applications, I work across the entire development lifecycle.',
    primaryCta: "Let's work together",
    secondaryCta: 'Explore my work',
    portraitImage: '',
    portraitAlt: 'Sushant Jadhav — Senior Full-Stack Developer and Technical Consultant',
  },
  profile: {
    label: 'A LITTLE ABOUT ME',
    heading: 'Building technology that makes business work better.',
    description: [
      'I work across the complete product development lifecycle. My experience combines frontend engineering, backend architecture, database design, API integrations, deployment and ongoing technical operations.',
      'I enjoy solving practical business problems through well-designed and dependable software.',
    ],
    currentlyLabel: 'CURRENT FOCUS',
    currentlyTitle: 'Independent Full-Stack Engineering & Technical Consulting',
    currentlyDetail:
      'Partnering with founders and teams to architect, build, and scale business platforms, SaaS products, and custom web applications.',
    highlights: [
      {
        value: 10,
        suffix: '+',
        label: 'Years Experience',
        sublabel: 'Production web & software delivery',
      },
      {
        value: 8,
        suffix: '+',
        label: 'Selected Platforms',
        sublabel: 'SaaS, events, CRM & e-commerce',
      },
      {
        value: null,
        suffix: '',
        displayText: 'End-to-End',
        label: 'Product Development',
        sublabel: 'Architecture through operations',
      },
    ],
  },
  about: {
    label: 'ABOUT ME',
    heading: 'From understanding the problem to shipping the product.',
    paragraphs: [
      "I'm a full-stack developer with more than a decade of experience working on web applications, business platforms and digital products.",
      'My work involves more than writing code. I understand business requirements, translate them into practical technical solutions, build the application, integrate third-party services, manage deployment and support the product after launch.',
      'I believe good software should be reliable, maintainable and useful to the people who depend on it.',
    ],
    principles: [
      {
        number: '01',
        title: 'Understand the business',
        description:
          'Understand the users, goals and actual operational challenges before choosing a technical solution.',
      },
      {
        number: '02',
        title: 'Build with purpose',
        description:
          'Develop maintainable applications with practical architecture and a focus on user experience.',
      },
      {
        number: '03',
        title: 'Deliver and improve',
        description: 'Deploy, monitor, maintain and continuously improve the product.',
      },
    ],
  },
  process: {
    label: 'WORKING APPROACH',
    heading: 'A structured path from idea to dependable software.',
    steps: [
      {
        number: '01',
        title: 'Discover',
        summary: 'Clarify business goals, workflows, constraints and user needs.',
      },
      {
        number: '02',
        title: 'Plan',
        summary: 'Design practical architecture, data models and delivery milestones.',
      },
      {
        number: '03',
        title: 'Build',
        summary: 'Develop clean frontend, backend and API integrations.',
      },
      {
        number: '04',
        title: 'Launch',
        summary: 'Configure infrastructure, security, DNS/SSL and ship to production.',
      },
      {
        number: '05',
        title: 'Improve',
        summary: 'Monitor, maintain and iterate based on real-world usage.',
      },
    ],
  },
  contact: {
    heading: 'Have an idea worth building?',
    description:
      "Whether you're looking to build a new product, improve an existing application or need a technical partner to help move your business forward, let's start a conversation.",
    ctaLabel: 'Start a conversation',
    locationLabel: 'India · Available globally',
    links: {
      email: 'work.sushantjadhav@gmail.com',
      linkedinUrl: 'https://www.linkedin.com/in/sushantjadhav2010/',
      githubUrl: '',
      whatsappNumber: '',
    },
  },
  footer: {
    copyright: '© 2026 Sushant Jadhav. Built with purpose.',
    tagline: 'Senior Full-Stack Developer · Technical Consultant',
  },
};

