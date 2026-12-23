import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { BaseLayout } from '@/components/layouts';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { VideoPlayer } from '@/components/ui/video-player';
import { YouTubeEmbed } from '@/components/ui/youtube-embed';
import projectsData from '@/data/projects.json';
import { Project, ProjectCategory, ProjectStatus } from '@/lib/types';
import { pageMetadata } from '@/lib/metadata';
import { cn, getYouTubeId } from '@/lib/utils';
import { getReleasedVideos } from '@/lib/videos';

// Recheck every 15 minutes so scheduled videos appear once they are public
export const revalidate = 900;

// Map JSON data to typed objects
const projects: Project[] = projectsData.map((p) => ({
  ...p,
  category: p.category as unknown as ProjectCategory,
  status: p.status as unknown as ProjectStatus,
}));

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return {
      title: 'Project Not Found',
    };
  }

  return pageMetadata({
    title: project.title,
    description: project.description,
    path: `/projects/${project.slug}`,
    image: project.thumbnailUrl,
  });
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  const videos = await getReleasedVideos(project.videos);

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  };

  return (
    <BaseLayout>
      <article className="py-20">
        <div className="container mx-auto px-4">
          {/* Back link */}
          <Link
            href="/projects"
            className="hover:text-accent-lime text-muted-foreground mb-8 inline-flex items-center gap-2 font-mono text-xs tracking-wider uppercase transition-colors"
          >
            <svg
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
            Back to Projects
          </Link>

          {/* Header */}
          <div className="max-w-3xl">
            <div className="mb-4 flex flex-wrap items-center gap-2">
              {project.tags.map((tag) => (
                <Badge key={tag} variant="secondary">
                  {tag}
                </Badge>
              ))}
            </div>
            <h1 className="text-foreground text-4xl font-bold tracking-tight sm:text-5xl">
              {project.title}
            </h1>
            <p className="text-muted-foreground mt-4 text-lg">
              {project.description}
            </p>

            {/* Meta info */}
            <div className="text-muted-foreground mt-6 flex flex-wrap items-center gap-6 font-mono text-xs">
              <div className="flex items-center gap-2">
                <span
                  className={`h-2 w-2 ${
                    project.status === 'completed'
                      ? 'bg-accent-lime'
                      : project.status === 'in_progress'
                        ? 'bg-amber-500'
                        : 'bg-muted-foreground'
                  }`}
                />
                <span className="tracking-wider uppercase">
                  {project.status.replace('_', ' ')}
                </span>
              </div>
              <div className="tracking-wider uppercase">
                {formatDate(project.startDate)}
                {project.endDate && ` - ${formatDate(project.endDate)}`}
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="mt-8 flex flex-wrap gap-4">
              {project.liveUrl && (
                <Button asChild>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {project.liveLabel ?? 'View Live Site'}
                    <svg
                      className="ml-2 h-4 w-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                      />
                    </svg>
                  </a>
                </Button>
              )}
              {project.githubUrl && (
                <Button asChild variant="outline">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View on GitHub
                    <svg
                      className="ml-2 h-4 w-4"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        fillRule="evenodd"
                        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </a>
                </Button>
              )}
            </div>
          </div>

          {/* Featured Image */}
          {project.thumbnailUrl && (
            <div className="border-border bg-muted/30 mt-12 overflow-hidden rounded-none border">
              <div className="relative aspect-video">
                <Image
                  src={project.thumbnailUrl}
                  alt={project.title}
                  fill
                  sizes="(min-width: 1536px) 1504px, 100vw"
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          )}

          {/* Split Overview and Features */}
          {project.longDescription && (
            <div className="mt-12 grid items-start gap-12 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <h2 className="text-foreground font-heading mb-4 text-2xl font-bold uppercase">
                  Overview
                </h2>
                <p className="text-muted-foreground leading-relaxed whitespace-pre-wrap">
                  {project.longDescription}
                </p>
              </div>

              {project.features && project.features.length > 0 && (
                <aside className="lg:border-border space-y-6 lg:col-span-4 lg:border-l lg:pl-8">
                  <div>
                    <span className="text-accent-lime mb-1 block font-mono text-[10px] tracking-widest uppercase">
                      KEY DELIVERABLES
                    </span>
                    <h3 className="text-foreground font-heading text-lg font-bold uppercase">
                      Features & Outcomes
                    </h3>
                  </div>

                  <ul className="space-y-6 text-sm">
                    {project.features.map((feature, i) => (
                      <li key={i} className="flex gap-3">
                        <span className="text-accent-lime font-serif text-lg font-normal italic select-none">
                          {(i + 1).toString().padStart(2, '0')}.
                        </span>
                        <div>
                          <h4 className="text-foreground font-heading leading-tight font-bold uppercase">
                            {feature.title}
                          </h4>
                          <p className="text-muted-foreground mt-1 text-xs leading-relaxed">
                            {feature.detail}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </aside>
              )}
            </div>
          )}

          {videos.length > 0 && (
            <div className="mt-12">
              <h2 className="text-foreground mb-6 text-2xl font-bold">Media</h2>
              <div
                className={cn(
                  'grid gap-8',
                  videos.length > 2 && 'sm:grid-cols-2'
                )}
              >
                {videos.map((video) => {
                  const youTubeId = getYouTubeId(video.url);
                  return (
                    <div key={video.url} className="space-y-3">
                      <h3 className="text-foreground text-lg font-medium">
                        {video.title}
                      </h3>
                      {youTubeId ? (
                        <YouTubeEmbed videoId={youTubeId} title={video.title} />
                      ) : (
                        <VideoPlayer url={video.url} />
                      )}
                      {video.description && (
                        <p className="text-muted-foreground max-w-2xl font-mono text-xs">
                          {video.description}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Gallery */}
          {project.images && project.images.length > 0 && (
            <div className="mt-12">
              <h2 className="text-foreground mb-6 text-2xl font-bold">
                Gallery
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {project.images.map((image, index) => (
                  <div
                    key={index}
                    className="border-border bg-muted/30 overflow-hidden rounded-none border"
                  >
                    <div className="relative aspect-video">
                      <Image
                        src={image}
                        alt={`${project.title} screenshot ${index + 1}`}
                        fill
                        sizes="(min-width: 640px) 50vw, 100vw"
                        className="object-cover"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </article>
    </BaseLayout>
  );
}
