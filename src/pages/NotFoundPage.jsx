import { Link } from 'react-router-dom';
import { BookOpen, Frown, Home } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <section className="relative min-h-[calc(100vh-5rem)] flex items-center justify-center bg-[#0a0a0a] bg-grid-pattern overflow-hidden py-16 px-4">
      <div className="pointer-events-none absolute top-1/4 right-1/4 w-72 h-72 rounded-full bg-orange-500/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-1/4 left-1/4 w-72 h-72 rounded-full bg-yellow-500/10 blur-3xl" />

      <div className="relative max-w-xl w-full text-center space-y-6">
        {/* Giant 404 with glow */}
        <div className="relative select-none">
          <span className="block text-[120px] sm:text-[170px] font-black leading-none gradient-text blur-2xl opacity-30 absolute inset-0">
            404
          </span>
          <span className="relative block text-[120px] sm:text-[170px] font-black leading-none gradient-text">
            404
          </span>
        </div>

        {/* Sad Face Icon */}
        <div className="relative inline-flex items-center justify-center w-20 h-20 rounded-full bg-[#161616] border border-orange-500/30 text-orange-400 mx-auto">
          <Frown className="w-9 h-9" />
          <span className="w-3 h-3 rounded-full bg-orange-500 absolute -top-1 -right-1 animate-bounce" />
          <span className="w-2.5 h-2.5 rounded-full bg-yellow-500 absolute -bottom-1 -left-1 animate-pulse" />
        </div>

        <div className="space-y-2">
          <h1 className="text-2xl sm:text-4xl font-extrabold text-white">
            عفواً! الصفحة غير موجودة
          </h1>
          <p className="text-neutral-400 text-sm sm:text-base leading-relaxed">
            الصفحة التي تبحث عنها غير موجودة أو تم نقلها. دعنا نعيدك إلى المسار
            الصحيح.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link to="/" className="btn-primary text-sm">
            <Home className="w-4 h-4" />
            <span>الذهاب للرئيسية</span>
          </Link>
          <Link to="/blog" className="btn-secondary text-sm">
            <BookOpen className="w-4 h-4" />
            <span>تصفح المقالات</span>
          </Link>
        </div>

        <div className="pt-6 border-t border-[#262626] flex items-center justify-center gap-4 text-xs text-neutral-500">
          <Link to="/blog" className="hover:text-orange-400 transition-colors">
            المدونة
          </Link>
          <span>•</span>
          <Link to="/about" className="hover:text-orange-400 transition-colors">
            من نحن
          </Link>
          <span>•</span>
          <Link to="/privacy" className="hover:text-orange-400 transition-colors">
            الخصوصية
          </Link>
        </div>
      </div>
    </section>
  );
}
