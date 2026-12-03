import { Link } from 'react-router-dom';
import { ChevronLeft, Home } from 'lucide-react';

/**
 * Shared layout for static legal pages (Privacy Policy, Terms of Service).
 */
export default function LegalPageLayout({
  title,
  badge,
  noticeTitle,
  noticeText,
  sections,
}) {
  return (
    <div className="min-h-screen bg-[#0a0a0a] py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <nav
          aria-label="مسار التنقل"
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#161616] border border-[#262626] text-xs text-neutral-300"
        >
          <Link to="/" className="hover:text-orange-400 transition-colors">
            <Home className="w-3.5 h-3.5" />
          </Link>
          <ChevronLeft className="w-3.5 h-3.5 text-neutral-600" />
          <span className="text-orange-400 font-semibold">{title}</span>
        </nav>

        <div>
          <div className="section-label mb-3">{badge}</div>
          <h1 className="text-3xl sm:text-5xl font-black text-white">{title}</h1>
        </div>

        <div className="p-5 rounded-2xl bg-orange-500/10 border border-orange-500/25 text-sm text-orange-200 leading-relaxed">
          <strong className="block text-orange-400 mb-1">{noticeTitle}</strong>
          {noticeText}
        </div>

        <div className="space-y-5">
          {sections.map((section, idx) => (
            <section
              key={section.title}
              className="p-6 rounded-2xl bg-[#161616] border border-[#262626] space-y-2"
            >
              <h2 className="text-lg font-bold text-white flex items-center gap-3">
                <span className="w-7 h-7 rounded-lg bg-orange-500/15 text-orange-400 text-xs font-extrabold flex items-center justify-center shrink-0">
                  {idx + 1}
                </span>
                {section.title}
              </h2>
              <p className="text-sm sm:text-base text-neutral-400 leading-relaxed">
                {section.body}
              </p>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
