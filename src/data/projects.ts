export interface ProjectItem {
  id: string;
  index: string;
  name: string;
  url: string;
  domain: string;
  category: string;
  description?: string;
  tags?: string[];
  featured: boolean;
  /** Optional path to a real screenshot in /public/projects/ (e.g. "/projects/corpvenue.webp"). */
  previewImage?: string;
  /** Subtle warm editorial tint for branded placeholder when screenshot is not supplied */
  accentTone: string;
}

export const primaryProjects: ProjectItem[] = [
  {
    id: 'pettato',
    index: '01',
    name: 'Pettato',
    url: 'https://pettato.com',
    domain: 'pettato.com',
    category: 'E-commerce / Pet Products',
    description:
      'An e-commerce experience focused on pet products, storefront presentation, product discovery and customer shopping journeys.',
    featured: true,
    previewImage: '/projects/pettato.webp',
    accentTone: '#EAECE5',
  },
  {
    id: 'corpvenue',
    index: '02',
    name: 'CorpVenue',
    url: 'https://corpvenue.com',
    domain: 'corpvenue.com',
    category: 'Corporate Events / Business Platform',
    description:
      'A corporate event ecosystem supporting businesses exploring venues, event services and related solutions.',
    featured: true,
    previewImage: '/projects/corpvenue.webp',
    accentTone: '#EDEBE3',
  },
  {
    id: 'engagementify',
    index: '03',
    name: 'Engagementify',
    url: 'https://engagementify.com/',
    domain: 'engagementify.com',
    category: 'Digital Marketing / Growth Platform',
    description:
      'A digital marketing agency platform focused on SEO, paid acquisition, lead generation and high-converting web experiences for brands across India.',
    featured: true,
    previewImage: '/projects/engagementify.webp',
    accentTone: '#EAECE8',
  },
  {
    id: 'mice-corpvenue',
    index: '04',
    name: 'MICE CorpVenue',
    url: 'https://micecorpvenue.com',
    domain: 'micecorpvenue.com',
    category: 'MICE / Corporate Events',
    description:
      'A business platform focused on meetings, incentives, conferences and exhibitions, with destination discovery and business enquiry journeys.',
    featured: true,
    previewImage: '/projects/mice-corpvenue.webp',
    accentTone: '#ECEAE3',
  },
  {
    id: 'plinthdesk',
    index: '05',
    name: 'Plinthdesk',
    url: 'https://plinthdesk.com',
    domain: 'plinthdesk.com',
    category: 'SaaS / CRM / Business Management',
    description:
      'A CRM and business management platform focused on organizing customer relationships, leads and operational workflows.',
    featured: true,
    previewImage: '/projects/plinthdesk.webp',
    accentTone: '#E8EAE6',
  },
];

export const additionalProjects: ProjectItem[] = [
  {
    id: 'qwikqrscan',
    index: '06',
    name: 'QwikQRScan',
    url: 'https://qwikqrscan.com',
    domain: 'qwikqrscan.com',
    category: 'Digital Product / QR Technology',
    featured: false,
    previewImage: '/projects/qwikqrscan.webp',
    accentTone: '#EBEAE6',
  },
  {
    id: 'wfe-corpvenue',
    index: '07',
    name: 'WFE – CorpVenue',
    url: 'https://wfe.corpvenue.com',
    domain: 'wfe.corpvenue.com',
    category: 'Event Technology / Registration',
    featured: false,
    previewImage: '/projects/wfe-corpvenue.webp',
    accentTone: '#ECEBE5',
  },
  {
    id: 'bookeventz',
    index: '08',
    name: 'BookEventz',
    url: 'https://bookeventz.com',
    domain: 'bookeventz.com',
    category: 'Venue & Event Booking',
    featured: false,
    previewImage: '/projects/bookeventz.webp',
    accentTone: '#EAE9E4',
  },
  {
    id: 'corporate-home-and-kids',
    index: '09',
    name: 'Home & Kids Corporate',
    url: 'https://corporate.homeandkidsproducts.com/',
    domain: 'corporate.homeandkidsproducts.com',
    category: 'Corporate Gifting',
    featured: false,
    previewImage: '/projects/corporate-home-and-kids.webp',
    accentTone: '#E8EBE6',
  },
  {
    id: 'crm-corpvenue',
    index: '10',
    name: 'CRM – CorpVenue',
    url: 'https://crm.corpvenue.com',
    domain: 'crm.corpvenue.com',
    category: 'CRM / Operations Platform',
    featured: false,
    previewImage: '/projects/crm-corpvenue.webp',
    accentTone: '#ECEBE5',
  },
  {
    id: 'seo-corpvenue',
    index: '11',
    name: 'SEO – CorpVenue',
    url: 'https://seo.corpvenue.com',
    domain: 'seo.corpvenue.com',
    category: 'SEO / Content Operations',
    featured: false,
    previewImage: '/projects/seo-corpvenue.webp',
    accentTone: '#EAE9E4',
  },
];
