import { ProjectVideo } from '@/lib/types';
import { getYouTubeId } from '@/lib/utils';

const PRIVATE_OR_MISSING = [401, 403, 404];

/** Asks YouTube whether a scheduled video can be watched yet. */
async function isReleased(video: ProjectVideo): Promise<boolean> {
  if (!video.publishAt) return true;

  const isPastDate = Date.now() >= Date.parse(video.publishAt);
  const id = getYouTubeId(video.url);
  if (!id) return isPastDate;

  try {
    const response = await fetch(
      `https://www.youtube.com/oembed?format=json&url=https://www.youtube.com/watch?v=${id}`,
      { next: { revalidate: 900 }, signal: AbortSignal.timeout(5000) }
    );
    if (response.ok) return true;
    if (PRIVATE_OR_MISSING.includes(response.status)) return false;
  } catch {
    // YouTube could not be reached, so fall back to the planned date.
  }
  return isPastDate;
}

/** Keeps the videos people can watch now. Those without `publishAt` always show. */
export async function getReleasedVideos(
  videos: ProjectVideo[] = []
): Promise<ProjectVideo[]> {
  const released = await Promise.all(videos.map(isReleased));
  return videos.filter((_, index) => released[index]);
}
