import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Send } from 'lucide-react';
import LogoMark from './LogoMark';
import { GithubIcon, LinkedinIcon, TwitterIcon, YoutubeIcon } from './SocialIcons';
import { categories, siteInfo } from '../data/blogData';

const CURRENT_YEAR = new Date().getFullYear();

const SOCIAL_LINKS = [
  { key: 'twitter', label: 'Twitter', icon: TwitterIcon },
  { key: 'github', label: 'GitHub', icon: GithubIcon },
  { key: 'linkedin', label: 'LinkedIn', icon: LinkedinIcon },
  { key: 'youtube', label: 'YouTube', icon: YoutubeIcon },
];

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="relative overflow-hidden bg-[#0a0a0a] border-t border-[#262626]">
      <div className="pointer-events-none absolute -top-24 right-1/4 w-72 h-72 rounded-full bg-orange-500/5 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-1/4 w-72 h-72 rounded-full bg-yellow-500/5 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link to="/" className="inline-flex items-center gap-3">
              <LogoMark size="sm" />
              <span className="text-xl font-extrabold text-white">{siteInfo.name}</span>
            </Link>
            <p className="text-sm text-neutral-400 leading-relaxed">
              {siteInfo.description}
            </p>
            <div className="flex items-center gap-2.5 pt-1">
              {SOCIAL_LINKS.map(({ key, label, icon: Icon }) => (
                <a
                  key={key}
                  href={siteInfo.social[key]}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-xl bg-[#161616] border border-[#262626] flex items-center justify-center text-neutral-400 hover:text-orange-400 hover:border-orange-500/40 transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Explore Column */}
          <div>
            <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
              <span className="w-6 h-0.5 bg-linear-to-l from-orange-500 to-transparent rounded-full" />
              استكشف
            </h3>
            <ul className="space-y-2.5 text-sm text-neutral-400">
              <li>
                <Link to="/" className="hover:text-orange-400 transition-colors">
                  الرئيسية
                </Link>
              </li>
              <li>
                <Link to="/blog" className="hover:text-orange-400 transition-colors">
                  المدونة
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-orange-400 transition-colors">
                  من نحن
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories Column */}
          <div>
            <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
              <span className="w-6 h-0.5 bg-linear-to-l from-orange-500 to-transparent rounded-full" />
              التصنيفات
            </h3>
            <ul className="space-y-2.5 text-sm text-neutral-400">
              {categories.slice(0, 4).map((cat) => (
                <li key={cat.name}>
                  <Link
                    to={`/blog?category=${encodeURIComponent(cat.name)}`}
                    className="hover:text-orange-400 transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Mini Newsletter Column */}
          <div>
            <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
              <span className="w-6 h-0.5 bg-linear-to-l from-orange-500 to-transparent rounded-full" />
              ابقَ على اطلاع
            </h3>
            <p className="text-sm text-neutral-400 mb-3">
              اشترك للحصول على أحدث المقالات والنصائح أسبوعياً.
            </p>
            <form onSubmit={handleSubscribe} className="space-y-2.5">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (subscribed) setSubscribed(false);
                }}
                placeholder="أدخل بريدك الإلكتروني"
                className="input-dark w-full px-3.5 py-2.5 text-sm"
              />
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-sm font-bold text-white bg-linear-to-l from-orange-500 to-orange-600 hover:from-orange-400 hover:to-orange-600 transition-all cursor-pointer"
              >
                {subscribed ? (
                  <>
                    <Check className="w-4 h-4" />
                    تم الاشتراك بنجاح
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    اشترك
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-6 border-t border-[#262626] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
          <p>© {CURRENT_YEAR} {siteInfo.name}. جميع الحقوق محفوظة.</p>
          <div className="flex items-center gap-5">
            <Link to="/privacy" className="hover:text-neutral-300 transition-colors">
              سياسة الخصوصية
            </Link>
            <Link to="/terms" className="hover:text-neutral-300 transition-colors">
              شروط الخدمة
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
