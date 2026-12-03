import { Link } from 'react-router-dom';
import { ArrowLeft, Calendar, Clock } from 'lucide-react';
import { formatArabicDate, getCategoryMeta } from '../utils/formatters';

/**
 * Renders a blog post card in either 'grid' (vertical) or 'list' (horizontal) layout.
 */
export default function PostCard({ post, variant = 'grid' }) {
  const isList = variant === 'list';
  const { badgeClass } = getCategoryMeta(post.category);
  const formattedDate = formatArabicDate(post.date);

  return (
    <Link
      to={`/blog/${post.slug}`}
      className={`card group overflow-hidden flex ${
        isList ? 'flex-col md:flex-row' : 'flex-col h-full'
      }`}
    >
      {/* Image */}
      <div
        className={`relative overflow-hidden bg-[#111111] shrink-0 ${
          isList ? 'w-full md:w-72 lg:w-80 h-56 md:h-auto' : 'h-52 w-full'
        }`}
      >
        <img
          src={post.image}
          alt={post.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {!isList && (
          <span className="absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-semibold bg-[#0a0a0a]/85 backdrop-blur-md text-white border border-white/10">
            {post.category}
          </span>
        )}
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-1 justify-between gap-4">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-3 text-xs text-neutral-400">
            {isList && (
              <span className={`px-3 py-1 rounded-full border font-semibold ${badgeClass}`}>
                {post.category}
              </span>
            )}
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-orange-400" />
              {post.readTime}
            </span>
            <span className="text-neutral-600">•</span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-neutral-500" />
              {formattedDate}
            </span>
          </div>

          <h3
            className={`font-bold text-white group-hover:text-orange-400 transition-colors leading-snug ${
              isList ? 'text-xl md:text-2xl' : 'text-lg line-clamp-2'
            }`}
          >
            {post.title}
          </h3>

          <p className="text-sm text-neutral-400 leading-relaxed line-clamp-2">
            {post.excerpt}
          </p>
        </div>

        {/* Author + Action */}
        <div className="pt-4 border-t border-[#262626] flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <img
              src={post.author.avatar}
              alt={post.author.name}
              loading="lazy"
              className="w-9 h-9 rounded-full object-cover ring-1 ring-[#333333] shrink-0"
            />
            <div className="min-w-0">
              <p className="text-sm font-semibold text-white truncate">
                {post.author.name}
              </p>
              <p className="text-xs text-neutral-500 truncate">{post.author.role}</p>
            </div>
          </div>

          {isList ? (
            <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-orange-400 group-hover:gap-2.5 transition-all shrink-0">
              اقرأ المقال
              <ArrowLeft className="w-4 h-4" />
            </span>
          ) : (
            <span className="w-9 h-9 rounded-full bg-[#202020] border border-[#2e2e2e] flex items-center justify-center text-neutral-300 group-hover:bg-orange-500 group-hover:text-white group-hover:border-orange-500 transition-colors shrink-0">
              <ArrowLeft className="w-4 h-4" />
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
