import { BaseLayout } from '@/components/layouts';
import projectsData from '@/data/projects.json';
import { Project, ProjectCategory, ProjectStatus } from '@/lib/types';
import { ProjectsFilter } from './ProjectsFilter';
import { projectCategoryLabels } from '@/lib/constants';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({
  title: 'Projects',
  description:
    'A collection of web applications, enterprise video solutions, video production, animation, community platforms, and creative projects by Kevin Adu-Poku.',
  path: '/projects',
});

// Map JSON data to typed objects
const projects: Project[] = projectsData.map((p) => ({
  ...p,
  category: p.category as unknown as ProjectCategory,
  status: p.status as unknown as ProjectStatus,
  // Cards don't show videos, so keep unreleased ones out of the page data
  videos: undefined,
}));

const filterCategories = [
  ProjectCategory.WEB_APP,
  ProjectCategory.VIDEO,
  ProjectCategory.DESIGN,
  ProjectCategory.ART_CULTURE,
];

const categories = [
  { value: 'all', label: 'All Projects' },
  ...filterCategories.map((value) => ({
    value,
    label: projectCategoryLabels[value],
  })),
];

export default function ProjectsPage() {
  return (
    <BaseLayout>
      <section className="py-20">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="text-center">
            <h1 className="text-foreground text-4xl font-bold tracking-tight sm:text-5xl">
              Projects
            </h1>
            <p className="text-muted-foreground mx-auto mt-4 max-w-2xl text-lg">
              A collection of my work spanning web applications, video
              production, animation, and community projects.
            </p>
          </div>

          {/* Client-side filtering */}
          <ProjectsFilter projects={projects} categories={categories} />
        </div>
      </section>
    </BaseLayout>
  );
}
