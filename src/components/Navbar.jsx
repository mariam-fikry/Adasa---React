import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Menu, Search, X } from 'lucide-react';
import LogoMark from './LogoMark';
import { siteInfo } from '../data/blogData';

const NAV_LINKS = [
  { to: '/', label: 'الرئيسية', end: true },
  { to: '/blog', label: 'المدونة', end: false },
  { to: '/about', label: 'من نحن', end: true },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [quickQuery, setQuickQuery] = useState('');
  const navigate = useNavigate();

  const handleQuickSearch = (e) => {
    e.preventDefault();
    const trimmed = quickQuery.trim();
    setSearchOpen(false);
    setMobileOpen(false);
    navigate(trimmed ? `/blog?search=${encodeURIComponent(trimmed)}` : '/blog');
  };

  const navItemClass = ({ isActive }) =>
    `px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
      isActive
        ? 'bg-linear-to-l from-orange-500 to-orange-600 text-white shadow-md shadow-orange-500/25'
        : 'text-neutral-300 hover:text-white'
    }`;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-20 bg-[#0a0a0a]/95 backdrop-blur-xl border-b border-[#262626]/70">
      <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        {/* Brand */}
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="flex items-center gap-3 group"
        >
          <LogoMark />
          <div className="leading-tight">
            <span className="block text-xl font-extrabold text-white group-hover:text-orange-400 transition-colors">
              {siteInfo.name}
            </span>
            <span className="hidden sm:block text-xs text-orange-400/80">
              {siteInfo.tagline}
            </span>
          </div>
        </Link>

        {/* Desktop Pill Nav */}
        <nav
          aria-label="التنقل الرئيسي"
          className="hidden md:flex items-center gap-1 p-1.5 rounded-full bg-[#161616] border border-[#262626]"
        >
          {NAV_LINKS.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end} className={navItemClass}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5">
          {searchOpen ? (
            <form onSubmit={handleQuickSearch} className="hidden sm:flex items-center gap-1.5">
              <input
                type="text"
                value={quickQuery}
                onChange={(e) => setQuickQuery(e.target.value)}
                placeholder="ابحث عن مقال..."
                autoFocus
                className="input-dark px-3.5 py-1.5 text-sm w-44 lg:w-56"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="إغلاق البحث"
                className="p-2 text-neutral-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </form>
          ) : (
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="بحث سريع"
              className="hidden sm:inline-flex w-10 h-10 items-center justify-center rounded-full text-neutral-400 hover:text-white hover:bg-[#161616] transition-colors cursor-pointer"
            >
              <Search className="w-4 h-4" />
            </button>
          )}

          <Link
            to="/blog"
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-full text-sm font-bold text-white bg-linear-to-l from-orange-500 to-orange-600 hover:from-orange-400 hover:to-orange-600 shadow-lg shadow-orange-500/20 transition-all"
          >
            ابدأ القراءة
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="فتح القائمة"
            className="md:hidden w-10 h-10 inline-flex items-center justify-center rounded-xl bg-[#161616] border border-[#262626] text-neutral-300 hover:text-white cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-[#0f0f0f] border-b border-[#262626] px-4 py-4 space-y-3">
          <form onSubmit={handleQuickSearch} className="flex gap-2">
            <input
              type="text"
              value={quickQuery}
              onChange={(e) => setQuickQuery(e.target.value)}
              placeholder="ابحث في المقالات..."
              className="input-dark flex-1 px-4 py-2.5 text-sm"
            />
            <button
              type="submit"
              className="px-4 py-2.5 rounded-xl bg-orange-500 text-white text-sm font-bold cursor-pointer"
            >
              بحث
            </button>
          </form>

          <div className="flex flex-col gap-1.5">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `px-4 py-2.5 rounded-xl text-sm font-medium ${
                    isActive
                      ? 'bg-orange-500/15 text-orange-400 border border-orange-500/30'
                      : 'text-neutral-300 hover:bg-[#161616]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>

          <Link
            to="/blog"
            onClick={() => setMobileOpen(false)}
            className="block w-full text-center py-2.5 rounded-full text-sm font-bold text-white bg-linear-to-l from-orange-500 to-orange-600"
          >
            ابدأ القراءة
          </Link>
        </div>
      )}
    </header>
  );
}
