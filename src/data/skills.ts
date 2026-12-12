export interface SkillGroup {
  category: string;
  items: string[];
}

export interface ExperienceRole {
  period: string;
  role: string;
  company: string;
  location?: string;
  current?: boolean;
  summary: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  year: string;
}

export const experienceRoles: ExperienceRole[] = [
  {
    period: 'Apr 2025 – Present',
    role: 'Senior Software Engineer',
    company: 'VoloX',
    current: true,
    summary:
      'Contributing to the development and maintenance of multiple React-based web applications, building shared component libraries, reusable design patterns, and scalable front-end architecture.',
  },
  {
    period: 'Mar 2024 – Mar 2025',
    role: 'Senior Software Engineer',
    company: 'iTEDIUM',
    summary:
      'Contributed to enterprise healthcare applications built with PHP and Laravel, implementing complex insurance workflows, business-critical logic, and robust data import solutions.',
  },
  {
    period: 'Feb 2021 – Dec 2023',
    role: 'Team Lead',
    company: 'Bookeventz',
    summary:
      'Led teams in developing Bookeventz.com (venue and vendor booking) and an e-commerce platform for toys using React.js, Next.js, Node.js, SSR, PHP, and MySQL on AWS and Ubuntu, while spearheading the Venue and Vendor Dashboard portal.',
  },
  {
    period: 'Sep 2020 – Feb 2021',
    role: 'Product Lead',
    company: 'TullyGully',
    summary:
      'Developed TullyGully.in, a comprehensive platform for displaying and ordering products offline, using React.js, Laravel, MySQL, Node.js, and React Native for mobile application development.',
  },
  {
    period: 'Mar 2019 – Oct 2019',
    role: 'Software Developer',
    company: 'Bitstreet Technology Pvt. Ltd.',
    summary:
      'Built backend services and REST APIs for the Postgram web and mobile application using Laravel, React.js, Node.js, and MySQL with a focus on clean code and security best practices.',
  },
  {
    period: 'Nov 2015 – Aug 2018',
    role: 'Software Developer',
    company: 'OSP Labs',
    location: 'Mumbai',
    summary:
      'Built backend services for HuLocal (an e-commerce app startup) and worked on PHCM, a US healthcare platform for FQHC, practices, and providers, using PHP, Laravel, AngularJS, MySQL, and Ionic.',
  },
];

export const educationItems: EducationItem[] = [
  {
    degree: 'B.Tech',
    institution: 'V.J.T.I.',
    year: '2015',
  },
  {
    degree: 'HSC',
    institution: 'Vartak College',
    year: '2011',
  },
  {
    degree: 'SSC',
    institution: 'AVS Vidyamandir Virar',
    year: '2009',
  },
];

export const skillGroups: SkillGroup[] = [
  {
    category: 'BACKEND',
    items: ['PHP', 'Laravel', 'REST APIs', 'Application architecture'],
  },
  {
    category: 'FRONTEND',
    items: ['React.js', 'Next.js', 'JavaScript', 'TypeScript', 'Inertia.js'],
  },
  {
    category: 'DATABASE',
    items: ['MySQL', 'Relational database design', 'Query optimization'],
  },
  {
    category: 'MOBILE',
    items: ['React Native'],
  },
  {
    category: 'INFRASTRUCTURE',
    items: ['AWS', 'Linux', 'Nginx', 'DNS', 'SSL', 'Server administration', 'Deployment'],
  },
  {
    category: 'INTEGRATIONS',
    items: ['Payment gateways', 'Third-party APIs', 'Webhooks', 'AI API integrations'],
  },
];
