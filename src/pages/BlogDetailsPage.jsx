import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Calendar,
  Check,
  ChevronLeft,
  Clock,
  Copy,
  Home,
  ListOrdered,
  Share2,
  Tag,
} from 'lucide-react';
import { LinkedinIcon, TwitterIcon } from '../components/SocialIcons';
import NotFoundPage from './NotFoundPage';
import { posts } from '../data/blogData';
import { formatArabicDate, parseArticleContent } from '../utils/formatters';

export default function BlogDetailsPage() {
  const { slug } = useParams();
  const [copied, setCopied] = useState(false);

  const post = posts.find(
    (item) => item.slug === slug || String(item.id) === String(slug)
  );

  if (!post) {
    return <NotFoundPage />;
  }

  const { intro, sections } = parseArticleContent(post.content);
  const formattedDate = formatArabicDate(post.date);
  const relatedPosts = posts
    .filter((item) => item.category === post.category && item.id !== post.id)
    .slice(0, 3);

  const currentUrl = typeof window !== 'undefined' ? window.location.href : '';

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(currentUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="bg-[#0a0a0a] min-h-screen">
      {/* Full-Bleed Cover Hero */}
      <section className="relative min-h-[480px] h-[58vh] flex items-end overflow-hidden border-b border-[#262626]">
        <img
          src={post.image}
          alt={post.title}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-t from-[#0a0a0a] via-[#0a0a0a]/75 to-[#0a0a0a]/40" />

        <div className="relative max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pb-10 pt-24 space-y-5">
          {/* Breadcrumb */}
          <nav
            aria-label="مسار التنقل"
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#161616]/85 backdrop-blur-md border border-[#262626] text-xs text-neutral-300"
          >
            <Link to="/" className="hover:text-orange-400 transition-colors">
              <Home className="w-3.5 h-3.5" />
            </Link>
            <ChevronLeft className="w-3.5 h-3.5 text-neutral-600" />
            <Link to="/blog" className="hover:text-orange-400 transition-colors">
              المدونة
            </Link>
            <ChevronLeft className="w-3.5 h-3.5 text-neutral-600" />
            <Link
              to={`/blog?category=${encodeURIComponent(post.category)}`}
              className="text-orange-400 font-semibold"
            >
              {post.category}
            </Link>
          </nav>

          {/* Meta Row */}
          <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-neutral-300">
            <span className="px-3.5 py-1 rounded-full bg-orange-500 text-white font-bold">
              {post.category}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-orange-400" />
              {formattedDate}
            </span>
            <span className="text-neutral-600">•</span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-orange-400" />
              {post.readTime}
            </span>
          </div>

          {/* Title */}
          <h1 className="text-3xl sm:text-5xl font-black text-white leading-tight max-w-4xl">
            {post.title}
          </h1>

          {/* Author Chip */}
          <div className="inline-flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-[#161616]/85 backdrop-blur-md border border-[#262626]">
            <img
              src={post.author.avatar}
              alt={post.author.name}
              className="w-10 h-10 rounded-full object-cover ring-1 ring-orange-500/40"
            />
            <div>
              <p className="text-sm font-bold text-white">{post.author.name}</p>
              <p className="text-xs text-neutral-400">{post.author.role}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content + Sticky Sidebar */}
      <section className="py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-12 items-start">
          {/* Article Body */}
          <article className="order-2 lg:order-1 space-y-8 min-w-0">
            {/* Excerpt Callout */}
            <blockquote className="p-6 rounded-2xl bg-orange-500/5 border border-orange-500/25 text-orange-200/90 text-lg leading-relaxed italic">
              &ldquo;{post.excerpt}&rdquo;
            </blockquote>

            {/* Intro */}
            {intro && (
              <p className="text-neutral-300 text-lg leading-loose">{intro}</p>
            )}

            {/* Sections */}
            <div className="space-y-8">
              {sections.map((section) => (
                <div
                  key={section.id}
                  id={section.id}
                  className="scroll-mt-28 space-y-3"
                >
                  <h2 className="text-2xl font-extrabold text-white flex items-center gap-3">
                    <span className="w-1.5 h-7 rounded-full bg-linear-to-b from-orange-500 to-yellow-500 shrink-0" />
                    {section.title}
                  </h2>
                  {section.paragraphs.map((paragraph, pIdx) => (
                    <p
                      key={pIdx}
                      className="text-neutral-300 text-base sm:text-lg leading-loose"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              ))}
            </div>

            {/* Tags */}
            {post.tags?.length > 0 && (
              <div className="pt-8 border-t border-[#262626] flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 text-sm font-bold text-neutral-300 ml-2">
                  <Tag className="w-4 h-4 text-orange-400" />
                  الوسوم:
                </span>
                {post.tags.map((tag) => (
                  <Link
                    key={tag}
                    to={`/blog?search=${encodeURIComponent(tag)}`}
                    className="px-3.5 py-1.5 rounded-full text-xs font-medium bg-[#161616] border border-[#262626] text-neutral-300 hover:border-orange-500/40 hover:text-orange-400 transition-colors"
                  >
                    # {tag}
                  </Link>
                ))}
              </div>
            )}

            {/* Share Bar */}
            <div className="p-5 rounded-2xl bg-[#161616] border border-[#262626] flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-sm font-bold text-white">
                <Share2 className="w-4 h-4 text-orange-400" />
                <span>شارك المقال</span>
              </div>

              <div className="flex items-center gap-2.5">
                <a
                  href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(post.title)}&url=${encodeURIComponent(currentUrl)}`}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="مشاركة على تويتر"
                  className="w-10 h-10 rounded-xl bg-[#111111] border border-[#262626] flex items-center justify-center text-neutral-300 hover:text-orange-400 hover:border-orange-500/40 transition-colors"
                >
                  <TwitterIcon className="w-4 h-4" />
                </a>
                <a
                  href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(currentUrl)}`}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="مشاركة على لينكدإن"
                  className="w-10 h-10 rounded-xl bg-[#111111] border border-[#262626] flex items-center justify-center text-neutral-300 hover:text-orange-400 hover:border-orange-500/40 transition-colors"
                >
                  <LinkedinIcon className="w-4 h-4" />
                </a>
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="inline-flex items-center gap-1.5 px-4 h-10 rounded-xl bg-[#111111] border border-[#262626] text-xs font-semibold text-neutral-300 hover:text-orange-400 hover:border-orange-500/40 transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-400" />
                      <span className="text-emerald-400">تم النسخ</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>نسخ الرابط</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Author Bio Card */}
            <div className="p-6 rounded-2xl bg-[#161616] border border-[#262626] flex flex-col sm:flex-row items-start sm:items-center gap-5">
              <img
                src={post.author.avatar}
                alt={post.author.name}
                className="w-16 h-16 rounded-2xl object-cover ring-2 ring-orange-500/30 shrink-0"
              />
              <div className="space-y-1">
                <span className="text-xs font-semibold text-orange-400">
                  كاتب المقال
                </span>
                <h3 className="text-lg font-bold text-white">{post.author.name}</h3>
                <p className="text-sm text-neutral-400">
                  {post.author.role} — يشارك خبراته العملية في {post.category} وتطوير
                  مهارات التصوير الاحترافي.
                </p>
              </div>
            </div>
          </article>

          {/* Sticky Sidebar */}
          <aside className="order-1 lg:order-2 lg:sticky lg:top-28 space-y-6">
            {/* Table of Contents */}
            {sections.length > 0 && (
              <div className="p-6 rounded-2xl bg-[#161616] border border-[#262626]">
                <h3 className="text-base font-bold text-white flex items-center gap-2.5 mb-4">
                  <span className="w-8 h-8 rounded-lg bg-orange-500/15 text-orange-400 flex items-center justify-center">
                    <ListOrdered className="w-4 h-4" />
                  </span>
                  محتويات المقال
                </h3>
                <ul className="space-y-2.5">
                  {sections.map((section, idx) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        className="flex items-center gap-2.5 text-sm text-neutral-400 hover:text-orange-400 transition-colors"
                      >
                        <span className="w-6 h-6 rounded-md bg-[#111111] border border-[#262626] text-xs font-bold flex items-center justify-center text-neutral-400 shrink-0">
                          {idx + 1}
                        </span>
                        <span className="line-clamp-1">{section.title}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Quick Stats */}
            <div className="grid grid-cols-2 gap-3">
              <div className="p-4 rounded-2xl bg-[#161616] border border-[#262626] text-center">
                <Clock className="w-4 h-4 text-orange-400 mx-auto mb-1.5" />
                <p className="text-xs font-bold text-white">{post.readTime}</p>
                <p className="text-[11px] text-neutral-500 mt-0.5">وقت القراءة</p>
              </div>
              <div className="p-4 rounded-2xl bg-[#161616] border border-[#262626] text-center">
                <Calendar className="w-4 h-4 text-orange-400 mx-auto mb-1.5" />
                <p className="text-xs font-bold text-white">{formattedDate}</p>
                <p className="text-[11px] text-neutral-500 mt-0.5">تاريخ النشر</p>
              </div>
            </div>

            {/* Sidebar Promo */}
            <div className="p-6 rounded-2xl bg-linear-to-br from-orange-500/15 to-[#161616] border border-orange-500/25 text-center space-y-3">
              <h3 className="text-base font-bold text-white">لا تفوّت جديدنا</h3>
              <p className="text-xs text-neutral-300 leading-relaxed">
                تصفح المزيد من المقالات المتخصصة في التصوير والإضاءة والمعدات.
              </p>
              <Link
                to="/blog"
                className="btn-primary w-full py-2.5 text-xs justify-center"
              >
                تصفح المزيد
              </Link>
            </div>
          </aside>
        </div>
      </section>

      {/* Related Posts */}
      {relatedPosts.length > 0 && (
        <section className="py-16 bg-[#111111] border-t border-[#262626]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between gap-4 mb-8">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                مقالات قد تعجبك
              </h2>
              <Link
                to={`/blog?category=${encodeURIComponent(post.category)}`}
                className="inline-flex items-center gap-1.5 text-sm font-bold text-orange-400 hover:text-orange-300"
              >
                عرض الكل
                <ArrowLeft className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedPosts.map((related) => (
                <Link
                  key={related.id}
                  to={`/blog/${related.slug}`}
                  className="group rounded-2xl bg-[#161616] border border-[#262626] hover:border-orange-500/35 overflow-hidden transition-all"
                >
                  <div className="h-44 overflow-hidden bg-[#0a0a0a]">
                    <img
                      src={related.image}
                      alt={related.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-5 space-y-3">
                    <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-orange-500/15 text-orange-400">
                      {related.category}
                    </span>
                    <h3 className="font-bold text-white group-hover:text-orange-400 transition-colors line-clamp-2">
                      {related.title}
                    </h3>
                    <div className="flex items-center justify-between pt-2 text-xs text-neutral-400">
                      <span className="flex items-center gap-2">
                        <img
                          src={related.author.avatar}
                          alt={related.author.name}
                          className="w-6 h-6 rounded-full object-cover"
                        />
                        {related.author.name}
                      </span>
                      <span>{related.readTime}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
