import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  Award,
  BookOpen,
  Compass,
  RefreshCw,
  Users,
} from 'lucide-react';
import { authors, categories, posts } from '../data/blogData';

const STATS = [
  { label: 'قارئ شهرياً', value: '+2 مليون' },
  { label: 'مقالة منشورة', value: `+${posts.length}` },
  { label: 'كاتب خبير', value: `${authors.length}` },
  { label: 'تصنيف متخصص', value: `${categories.length}` },
];

const VALUES = [
  {
    title: 'الجودة أولاً',
    desc: 'نراجع كل مقال بدقة لنقدم معلومات موثوقة وتقنيات مجربة من أرض الواقع.',
    icon: Award,
  },
  {
    title: 'تركيز عملي',
    desc: 'بعيداً عن التعقيد النظري، نركز على خطوات واضحة وإعدادات يمكنك تطبيقها فوراً.',
    icon: Compass,
  },
  {
    title: 'المجتمع',
    desc: 'نؤمن أن مشاركة المعرفة والخبرة بين المصورين تصنع محتوى إبداعياً أرقى.',
    icon: Users,
  },
  {
    title: 'دائماً محدث',
    desc: 'نواكب أحدث الكاميرات والعدسات وأساليب المعالجة الرقمية باستمرار.',
    icon: RefreshCw,
  },
];

export default function AboutPage() {
  return (
    <div className="bg-[#0a0a0a] min-h-screen">
      {/* Mission Hero */}
      <section className="relative overflow-hidden bg-grid-pattern py-20 border-b border-[#262626]">
        <div className="pointer-events-none absolute top-10 right-1/3 w-80 h-80 rounded-full bg-orange-500/10 blur-3xl" />

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="section-label mb-4">من نحن</div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight mb-6">
            مهمتنا هي <span className="gradient-text">الإعلام والإلهام</span>
          </h1>
          <p className="text-lg text-neutral-400 max-w-2xl mx-auto leading-relaxed mb-12">
            عدسة منصة عربية متخصصة في فن التصوير الفوتوغرافي، تهدف إلى تمكين المصورين
            المبتدئين والمحترفين من خلال محتوى عملي ومبسط.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="bg-[#161616] border border-[#262626] rounded-2xl p-6"
              >
                <div className="text-2xl sm:text-3xl font-black gradient-text">
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm text-neutral-400 mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-[#111111] border-b border-[#262626]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="section-label mb-3">قيمنا</div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
              ما يميز محتوانا
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map(({ title, desc, icon: Icon }) => (
              <div key={title} className="card p-6 space-y-3">
                <span className="w-12 h-12 rounded-2xl bg-orange-500/15 border border-orange-500/25 flex items-center justify-center text-orange-400">
                  <Icon className="w-5 h-5" />
                </span>
                <h3 className="text-lg font-bold text-white">{title}</h3>
                <p className="text-sm text-neutral-400 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Writers Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="section-label mb-3">فريق التحرير</div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
              تعرف على كتابنا
            </h2>
            <p className="text-neutral-400 mt-2">
              نخبة من المصورين والمدربين المشاركين في إثراء المحتوى العربي
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
            {authors.slice(0, 12).map((author) => (
              <Link
                key={author.name}
                to={`/blog?search=${encodeURIComponent(author.name)}`}
                className="card p-5 text-center flex flex-col items-center gap-3 group"
              >
                <img
                  src={author.avatar}
                  alt={author.name}
                  loading="lazy"
                  className="w-16 h-16 rounded-full object-cover ring-2 ring-[#262626] group-hover:ring-orange-500/50 transition-all"
                />
                <div>
                  <h3 className="font-bold text-white group-hover:text-orange-400 transition-colors">
                    {author.name}
                  </h3>
                  <p className="text-xs text-neutral-500 mt-0.5">{author.role}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="pb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-[#161616] border border-[#262626] p-8 sm:p-12 text-center space-y-5">
            <BookOpen className="w-10 h-10 text-orange-400 mx-auto" />
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              لديك أسئلة؟ دعنا نتحدث!
            </h2>
            <p className="text-neutral-400 max-w-lg mx-auto text-sm sm:text-base">
              ابدأ رحلتك الآن بتصفح مقالاتنا التعليمية في التصوير والإضاءة والمعدات.
            </p>
            <Link to="/blog" className="btn-primary text-sm">
              <span>تصفح المقالات</span>
              <ArrowLeft className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
