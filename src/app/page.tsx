import type { Metadata } from 'next';
import { BaseLayout } from '@/components/layouts';
import { Hero } from '@/components/sections/Hero';
import { AboutTeaser } from '@/components/sections/AboutTeaser';
import { ServicesTeaser } from '@/components/sections/ServicesTeaser';
import { FeaturedProjects } from '@/components/sections/FeaturedProjects';
import projectsData from '@/data/projects.json';
import { Project, ProjectCategory, ProjectStatus } from '@/lib/types';

// Map JSON data to typed objects
const projects: Project[] = projectsData.map((p) => ({
  ...p,
  category: p.category as unknown as ProjectCategory,
  status: p.status as unknown as ProjectStatus,
  // Cards don't show videos, so keep unreleased ones out of the page data
  videos: undefined,
}));

const featuredProjects = projects
  .filter((p) => p.featured)
  .sort((a, b) => a.order - b.order)
  .slice(0, 4);

export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

const jwpClients = [
  'Forbes',
  'NBCU',
  'NPR',
  'TMZ',
  'Fox',
  'Thomson Reuters',
  'Guitar Center',
  'Hedgeye',
  'Weather Channel',
  'Pelmorex',
  'StockX',
  'Skilljar',
  'GoNoodle',
  'Barre3',
  'Accessible Media',
  'Journy.tv',
];

const previousCompanies = ['Apple', 'Yale University', 'Datto'];

export default function HomePage() {
  return (
    <BaseLayout>
      <Hero />

      {/* Client & Experience Strips */}
      <div className="dark:border-border border-b border-black/10 py-6">
        <div className="container mx-auto px-4">
          {/* JW Player Clients */}
          <p className="text-muted-foreground mb-4 text-center font-mono text-[10px] tracking-[0.3em] uppercase">
            Clients Engineered For @ JW Player
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-3">
            {jwpClients.map((name) => (
              <span
                key={name}
                className="font-heading text-foreground/70 hover:text-foreground text-lg font-bold tracking-widest uppercase transition-colors"
              >
                {name}
              </span>
            ))}
          </div>

          {/* Divider */}
          <div className="dark:bg-muted/30 mx-auto my-5 h-px w-32 bg-black/5" />

          {/* Previous Companies */}
          <p className="text-muted-foreground mb-3 text-center font-mono text-[10px] tracking-[0.3em] uppercase">
            Previously At
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-3">
            {previousCompanies.map((name) => (
              <span
                key={name}
                className="font-heading text-foreground/70 hover:text-foreground text-sm font-bold tracking-widest uppercase transition-colors"
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>

      <AboutTeaser />
      <ServicesTeaser />
      <FeaturedProjects projects={featuredProjects} />
    </BaseLayout>
  );
}
