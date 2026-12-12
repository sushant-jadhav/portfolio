export interface ServiceBlock {
  number: string;
  title: string;
  description: string;
  deliverables: string[];
}

export const servicesData: ServiceBlock[] = [
  {
    number: '01',
    title: 'Full-Stack Development',
    description:
      'Building modern web applications, SaaS platforms, business systems and custom software.',
    deliverables: [
      'Laravel development',
      'React and Next.js applications',
      'API development',
      'Database architecture',
      'Application development',
    ],
  },
  {
    number: '02',
    title: 'Business Platforms & SaaS',
    description: 'Developing practical business software that simplifies operations.',
    deliverables: [
      'CRM systems',
      'Admin dashboards',
      'Vendor portals',
      'Booking platforms',
      'Event registration systems',
      'E-commerce applications',
    ],
  },
  {
    number: '03',
    title: 'Technical Consulting & Operations',
    description: 'Helping businesses manage and improve their technology.',
    deliverables: [
      'Technical architecture',
      'Infrastructure management',
      'AWS and Linux deployment',
      'Payment gateway integration',
      'Third-party integrations',
      'Ongoing maintenance',
    ],
  },
];

