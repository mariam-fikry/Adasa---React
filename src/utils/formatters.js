import { Sun, User, Mountain, Sparkles, Camera } from 'lucide-react';

/**
 * Formats an ISO date string (YYYY-MM-DD) into a readable Arabic date.
 */
export function formatArabicDate(dateStr) {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  if (Number.isNaN(date.getTime())) return dateStr;
  return new Intl.DateTimeFormat('ar-EG', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);
}

/**
 * Parses markdown-like article content separated by `## Headings`
 * into an intro block and anchored sections for the Table of Contents.
 */
export function parseArticleContent(content = '') {
  const parts = content.split(/\n##\s+/);
  const intro = parts[0]?.trim() || '';
  const sections = parts.slice(1).map((block, index) => {
    const lines = block.split('\n');
    const title = lines[0]?.trim() || '';
    const body = lines.slice(1).join('\n').trim();
    const paragraphs = body
      .split(/\n\n+/)
      .map((p) => p.trim())
      .filter(Boolean);

    return {
      id: `section-${index}`,
      title,
      paragraphs,
    };
  });

  return { intro, sections };
}

const CATEGORY_MAP = {
  'إضاءة': {
    icon: Sun,
    badgeClass: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
  },
  'بورتريه': {
    icon: User,
    badgeClass: 'bg-purple-500/15 text-purple-400 border-purple-500/30',
  },
  'مناظر طبيعية': {
    icon: Mountain,
    badgeClass: 'bg-blue-500/15 text-blue-400 border-blue-500/30',
  },
  'تقنيات': {
    icon: Sparkles,
    badgeClass: 'bg-orange-500/15 text-orange-400 border-orange-500/30',
  },
  'معدات': {
    icon: Camera,
    badgeClass: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
  },
};

export function getCategoryMeta(categoryName) {
  return (
    CATEGORY_MAP[categoryName] || {
      icon: Camera,
      badgeClass: 'bg-orange-500/15 text-orange-400 border-orange-500/30',
    }
  );
}
