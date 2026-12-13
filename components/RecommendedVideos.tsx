'use client';

import { PlayCircle } from 'lucide-react';
import { useLocale } from '@/components/LocaleProvider';
import { recommendedForCourse } from '@/lib/recommended-videos';

// "Recommended videos" strip for course + lesson pages (Daniel, Dec 12 2026:
// if a course page looks thin, recommend videos too — Direnya on YouTube).
export function RecommendedVideos({ courseSlug }: { courseSlug?: string | null }) {
  const { t } = useLocale();
  const videos = recommendedForCourse(courseSlug);
  if (videos.length === 0) return null;
  return (
    <section className="mt-10">
      <h2 className="font-heading text-lg font-bold text-textneutral">{t('recommendedVideos')}</h2>
      <p className="mt-1 text-sm text-gray-500">{t('recommendedVideosSub')}</p>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        {videos.map((v) => (
          <a
            key={v.url}
            href={v.url}
            target="_blank"
            rel="noreferrer"
            className="flex items-start gap-3 rounded-2xl border border-gray-100 bg-white p-4 shadow-card transition hover:border-secondary/50 dark:border-gray-800 dark:bg-gray-900"
          >
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-red-50 text-red-600 dark:bg-red-950/50">
              <PlayCircle size={24} />
            </span>
            <span className="min-w-0">
              <span className="block font-heading text-sm font-bold text-textneutral">{v.title}</span>
              {v.note && <span className="mt-0.5 block text-xs text-gray-500">{v.note}</span>}
              <span className="mt-1 block text-xs font-semibold text-primary">{t('watchOnYouTube')} →</span>
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
