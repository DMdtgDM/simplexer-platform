// Curated recommended videos shown on course and lesson pages.
// Edit this list only — no database change needed. Add a real YouTube
// video/playlist URL per course slug when one exists; everything else
// falls back to the Direnya channel playlist (Amharic lessons).
export type RecommendedVideo = { title: string; url: string; note?: string };

export const DIRENYA_PLAYLIST: RecommendedVideo = {
  title: 'ድርኛ — Direnya lessons in Amharic',
  url: 'https://www.youtube.com/playlist?list=PLN4v_a4DafVsDafVs',
  note: 'Coding and school lessons, taught in Amharic.',
};

// Key: course slug. Add entries as videos are published, e.g.
// 'money-basics-for-ethiopians': [{ title: '...', url: 'https://youtu.be/...' }],
export const RECOMMENDED_BY_COURSE: Record<string, RecommendedVideo[]> = {};

export function recommendedForCourse(courseSlug?: string | null): RecommendedVideo[] {
  const specific = courseSlug ? RECOMMENDED_BY_COURSE[courseSlug] : undefined;
  return specific && specific.length > 0 ? [...specific, DIRENYA_PLAYLIST] : [DIRENYA_PLAYLIST];
}
