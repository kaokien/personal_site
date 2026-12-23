import { ProjectCategory, SiteConfig } from '@/lib/types';

export const projectCategoryLabels: Record<ProjectCategory, string> = {
  [ProjectCategory.WEB_APP]: 'Web Apps',
  [ProjectCategory.MOBILE_APP]: 'Mobile Apps',
  [ProjectCategory.VIDEO]: 'Video & Animation',
  [ProjectCategory.DESIGN]: 'Community',
  [ProjectCategory.OPEN_SOURCE]: 'Open Source',
  [ProjectCategory.ART_CULTURE]: 'Art & Culture',
};

export const siteConfig: SiteConfig = {
  name: 'Kevin Adu-Poku',
  title: 'Kevin Adu-Poku | Growth Solutions Engineer',
  description:
    'Growth Solutions Engineer specializing in video technology, platform optimization, and driving measurable revenue through custom engineering solutions.',
  url: 'https://www.kevinadupoku.com',
  email: 'kevin.adupoku@icloud.com',
  socials: [
    {
      name: 'LinkedIn',
      url: 'https://www.linkedin.com/in/kevinadupoku',
      icon: 'linkedin',
    },
    {
      name: 'GitHub',
      url: 'https://github.com/kaokien',
      icon: 'github',
    },
    {
      name: 'Instagram',
      url: 'https://instagram.com/kevysupr3me',
      icon: 'instagram',
    },
  ],
};

export const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/projects', label: 'Projects' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
];
