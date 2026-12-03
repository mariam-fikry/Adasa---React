import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  FolderOpen,
  Mail,
  PenTool,
  Sparkles,
  Users,
} from 'lucide-react';
import PostCard from '../components/PostCard';
import { authors, categories, posts } from '../data/blogData';
import { formatArabicDate, getCategoryMeta } from '../utils/formatters';

export default function HomePage() {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const featuredPosts = posts.filter((post) => post.featured);
  const latestPosts = posts.filter((post) => !post.featured).slice(0, 3);

  const categoryCounts = posts.reduce((acc, post) => {
    acc[post.category] = (acc[post.category] || 0) + 1;
    return acc;
  }, {});

  const heroStats = [
    { label: 'مقالة متخصصة', value: `+${posts.length}`, icon: BookOpen },
    { label: 'قارئ شهرياً', value: '+10ألف', icon: Users },
    { label: 'تصنيفات متنوعة', value: `${categories.length}`, icon: FolderOpen },
    { label: 'كاتب ومصور', value: `${authors.length}`, icon: PenTool },
  ];

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setIsSubscribed(true);
    setNewsletterEmail('');
  };

  return (
    <div className="overflow-hidden">
      {/* 1. Hero Section */}
      <section className="relative min-h-[88vh] flex items-center bg-[#0a0a0a] bg-grid-pattern py-20">
        <div className="pointer-events-none absolute top-16 right-1/4 w-96 h-96 rounded-full bg-orange-500/10 blur-3xl animate-pulse" />
        <div className="pointer-events-none absolute bottom-12 left-1/4 w-80 h-80 rounded-full bg-yellow-500/10 blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center">
          <div className="section-label mb-6">
            <span className="w-2 h-2 rounded-full bg-orange-500 animate-ping" />
            <span>مرحباً بك في عدسة</span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-tight max-w-4xl mx-auto mb-6">
            اكتشف <span className="gradient-text">فن</span> التصوير الفوتوغرافي
          </h1>

          <p className="text-lg sm:text-xl text-neutral-400 max-w-2xl mx-auto leading-relaxed mb-10">
            انغمس في أسرار المحترفين ونصائح عملية لتطوير مهاراتك في التصوير
            الفوتوغرافي، الإضاءة، والتكوين الفني.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 mb-16">
            <Link to="/blog" className="btn-primary">
              <span>استكشف المقالات</span>
              <ArrowLeft className="w-4 h-4" />
            </Link>
            <Link to="/about" className="btn-secondary">
              <span>اعرف المزيد</span>
            </Link>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {heroStats.map(({ label, value, icon: Icon }) => (
              <div
                key={label}
                className="bg-[#161616]/90 backdrop-blur-md border border-[#262626] rounded-2xl p-5 hover:border-orange-500/30 transition-colors"
              >
                <Icon className="w-5 h-5 text-orange-400 mx-auto mb-2" />
                <div className="text-2xl sm:text-3xl font-extrabold text-white">
                  {value}
                </div>
                <div className="text-xs sm:text-sm text-neutral-400 mt-1">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Featured Posts Section */}
      <section className="py-20 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <div className="section-label mb-3">
                <Sparkles className="w-3.5 h-3.5" />
                <span>مميز</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
                مقالات مختارة
              </h2>
              <p className="text-neutral-400 mt-2">
                محتوى منتقى بعناية لبدء رحلة تعلمك في عالم التصوير
              </p>
            </div>
            <Link to="/blog" className="btn-primary self-start sm:self-auto text-sm py-3 px-6">
              <span>عرض الكل</span>
              <ArrowLeft className="w-4 h-4" />
            </Link>
          </div>

          <div className="space-y-6">
            {featuredPosts.map((post) => (
              <Link
                key={post.id}
                to={`/blog/${post.slug}`}
                className="group block rounded-3xl bg-[#161616] border border-[#262626] hover:border-orange-500/35 overflow-hidden transition-all duration-300"
              >
                <article className="grid md:grid-cols-12 items-stretch">
                  <div className="md:col-span-5 relative h-60 md:h-auto min-h-[260px] overflow-hidden bg-[#111111]">
                    <img
                      src={post.image}
                      alt={post.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-bold bg-orange-500 text-white shadow-lg">
                      مميز
                    </span>
                  </div>

                  <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center gap-3 text-xs text-neutral-400">
                        <span className="px-3 py-1 rounded-full bg-orange-500/15 text-orange-400 border border-orange-500/25 font-semibold">
                          {post.category}
                        </span>
                        <span>{post.readTime}</span>
                        <span className="text-neutral-600">•</span>
                        <span>{formatArabicDate(post.date)}</span>
                      </div>

                      <h3 className="text-2xl sm:text-3xl font-bold text-white group-hover:text-orange-400 transition-colors leading-snug">
                        {post.title}
                      </h3>

                      <p className="text-neutral-400 leading-relaxed line-clamp-2">
                        {post.excerpt}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-[#262626]">
                      <div className="flex items-center gap-3">
                        <img
                          src={post.author.avatar}
                          alt={post.author.name}
                          loading="lazy"
                          className="w-10 h-10 rounded-full object-cover ring-1 ring-[#333333]"
                        />
                        <div>
                          <p className="text-sm font-semibold text-white">
                            {post.author.name}
                          </p>
                          <p className="text-xs text-neutral-500">{post.author.role}</p>
                        </div>
                      </div>

                      <span className="inline-flex items-center gap-2 text-sm font-bold text-orange-400 group-hover:gap-3 transition-all">
                        اقرأ المقال
                        <ArrowLeft className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Categories Section */}
      <section className="py-20 bg-[#111111] border-y border-[#262626]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="section-label mb-3">التصنيفات</div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
              استكشف حسب الموضوع
            </h2>
            <p className="text-neutral-400 mt-2">
              اختر المجال الذي يثير شغفك وتصفح المقالات المتخصصة فيه
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6">
            {categories.map((cat) => {
              const { icon: Icon } = getCategoryMeta(cat.name);
              const totalInCategory = categoryCounts[cat.name] ?? cat.count;

              return (
                <Link
                  key={cat.name}
                  to={`/blog?category=${encodeURIComponent(cat.name)}`}
                  className="card p-6 text-center group flex flex-col items-center justify-center gap-3"
                >
                  <span className="w-14 h-14 rounded-2xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-400 group-hover:bg-orange-500 group-hover:text-white transition-colors">
                    <Icon className="w-6 h-6" />
                  </span>
                  <h3 className="text-lg font-bold text-white group-hover:text-orange-400 transition-colors">
                    {cat.name}
                  </h3>
                  <p className="text-xs text-neutral-400">{totalInCategory} مقالات</p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Latest Posts Section */}
      <section className="py-20 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <div className="section-label mb-3">الأحدث</div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
                أحدث المقالات
              </h2>
              <p className="text-neutral-400 mt-2">
                تغطية مستمرة لأحدث التقنيات والنصائح العملية للمصورين
              </p>
            </div>
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-sm font-bold text-orange-400 hover:text-orange-300 transition-colors"
            >
              <span>عرض جميع المقالات</span>
              <ArrowLeft className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {latestPosts.map((post) => (
              <PostCard key={post.id} post={post} variant="grid" />
            ))}
          </div>
        </div>
      </section>

      {/* 5. Newsletter CTA Section */}
      <section className="py-20 bg-[#0a0a0a]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden bg-[#161616] rounded-3xl border border-[#262626] p-8 sm:p-12 text-center">
            <div className="pointer-events-none absolute -top-20 right-1/2 translate-x-1/2 w-72 h-72 rounded-full bg-orange-500/10 blur-3xl" />

            <div className="relative">
              <span className="w-14 h-14 rounded-2xl bg-orange-500/15 border border-orange-500/30 inline-flex items-center justify-center text-orange-400 mb-6">
                <Mail className="w-6 h-6" />
              </span>

              <h2 className="text-2xl sm:text-4xl font-extrabold text-white mb-3">
                اشترك في نشرتنا الإخبارية
              </h2>
              <p className="text-neutral-400 max-w-xl mx-auto mb-8">
                احصل على أحدث دروس التصوير، أسرار الإضاءة، ومراجعات المعدات مباشرة في
                بريدك الإلكتروني.
              </p>

              <form
                onSubmit={handleNewsletterSubmit}
                className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto mb-6"
              >
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => {
                    setNewsletterEmail(e.target.value);
                    if (isSubscribed) setIsSubscribed(false);
                  }}
                  placeholder="أدخل بريدك الإلكتروني"
                  className="input-dark flex-1 px-5 py-3.5 text-sm"
                />
                <button
                  type="submit"
                  className="btn-primary py-3.5 px-7 text-sm shrink-0 cursor-pointer"
                >
                  اشترك الآن
                </button>
              </form>

              {isSubscribed && (
                <p className="inline-flex items-center gap-2 text-sm text-emerald-400 mb-4">
                  <CheckCircle2 className="w-4 h-4" />
                  شكراً لاشتراكك! ستصلك أحدث مقالاتنا قريباً.
                </p>
              )}

              <p className="text-xs text-neutral-500">
                انضم لـ +10,000 مصور • بدون إزعاج • إلغاء الاشتراك في أي وقت
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
