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

// Key: course slug. Videos checked Dec 13, 2026 — Amharic-led where
// possible, matched to each course's lessons.
export const RECOMMENDED_BY_COURSE: Record<string, RecommendedVideo[]> = {
  'money-basics-for-ethiopians': [
    {
      title: 'ደመወዝ ለምን ቶሎ ያልቃል? — Why does the salary run out so fast?',
      url: 'https://www.youtube.com/watch?v=W-6Mohaqn8Q',
      note: '4 money leaks + 4 budget steps, in Amharic and English.',
    },
    {
      title: 'በ20ዎቹ ማቆም ያለባችሁ 10 የገንዘብ ስህተቶች — 10 money mistakes to stop in your 20s',
      url: 'https://www.youtube.com/watch?v=B_U4wq0gKIU',
      note: 'Debt, emergency fund and budgeting, in Amharic.',
    },
    {
      title: 'ከተቀጣሪነት ነፃ ለመውጣት 10 ቴክኒኮች — How to achieve financial freedom',
      url: 'https://www.youtube.com/watch?v=Geb0mftMS30',
      note: 'Extra income and managing money with a plan, in Amharic.',
    },
  ],
  'english-conversation-for-ethiopians': [
    {
      title: 'እንግሊዝኛ ቋንቋ ለጀማሪዎች — English for beginners (playlist)',
      url: 'https://www.youtube.com/playlist?list=PLGrwqzqW52UVwjvDU6p6s1foNpUzytPN9',
      note: 'Greetings, introductions and everyday conversation, in Amharic.',
    },
    {
      title: '200 Everyday Phrases: English ↔ አማርኛ',
      url: 'https://www.youtube.com/watch?v=JnJZ3LwPrkw',
      note: 'Greetings, family, shopping, directions and more.',
    },
    {
      title: 'Verb to Be (Am, Is, Are) — ቀላሉ የእንግሊዝኛ ዓረፍተ ነገር ቀመር',
      url: 'https://www.youtube.com/watch?v=pnvjY4cMt1E',
      note: 'Build your first full sentences, explained in Amharic.',
    },
  ],
  'design-on-your-phone': [
    {
      title: 'Full Canva Tutorial in Amharic — ከዜሮ እስከ ባለሙያ',
      url: 'https://www.youtube.com/watch?v=rMQbSwNriUI',
      note: 'Canva from zero, explained in Amharic.',
    },
    {
      title: 'How To Use Canva On Android Phone — Beginner Guide',
      url: 'https://www.youtube.com/watch?v=Y5ug2JqiSNc',
      note: 'Templates, elements and exporting, on your phone.',
    },
    {
      title: 'How to Make a Logo in Canva (on your phone)',
      url: 'https://www.youtube.com/watch?v=0szS5L-0cfk',
      note: 'A clean logo from a free template, in about a minute.',
    },
  ],
};

export function recommendedForCourse(courseSlug?: string | null): RecommendedVideo[] {
  const specific = courseSlug ? RECOMMENDED_BY_COURSE[courseSlug] : undefined;
  return specific && specific.length > 0 ? [...specific, DIRENYA_PLAYLIST] : [DIRENYA_PLAYLIST];
}
