import { useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  List,
  RotateCcw,
  Search,
  X,
} from 'lucide-react';
import PostCard from '../components/PostCard';
import { categories, posts } from '../data/blogData';

const POSTS_PER_PAGE = 6;
const ALL_CATEGORY = 'الكل';

export default function BlogPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [viewMode, setViewMode] = useState('grid');
  const [currentPage, setCurrentPage] = useState(1);
  const resultsRef = useRef(null);

  const paramCategory = searchParams.get('category') || ALL_CATEGORY;
  const selectedCategory = categories.some((c) => c.name === paramCategory)
    ? paramCategory
    : ALL_CATEGORY;
  const searchQuery = searchParams.get('search') || '';

  // Filter posts by selected category and search query
  const filteredPosts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return posts.filter((post) => {
      const matchesCategory =
        selectedCategory === ALL_CATEGORY || post.category === selectedCategory;

      if (!matchesCategory) return false;
      if (!query) return true;

      const searchableText = [
        post.title,
        post.excerpt,
        post.category,
        post.author.name,
        ...(post.tags || []),
      ]
        .join(' ')
        .toLowerCase();

      return searchableText.includes(query);
    });
  }, [searchQuery, selectedCategory]);

  // Pagination math (6 posts per page)
  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / POSTS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * POSTS_PER_PAGE;
  const paginatedPosts = filteredPosts.slice(startIndex, startIndex + POSTS_PER_PAGE);

  const syncParams = (nextCategory, nextSearch) => {
    const params = {};
    if (nextCategory && nextCategory !== ALL_CATEGORY) {
      params.category = nextCategory;
    }
    if (nextSearch.trim()) {
      params.search = nextSearch;
    }
    setSearchParams(params, { replace: true });
  };

  const handleCategoryChange = (categoryName) => {
    setCurrentPage(1);
    syncParams(categoryName, searchQuery);
  };

  const handleSearchChange = (value) => {
    setCurrentPage(1);
    syncParams(selectedCategory, value);
  };

  const handleResetFilters = () => {
    setCurrentPage(1);
    setSearchParams({}, { replace: true });
  };

  const handlePageChange = (page) => {
    if (page < 1 || page > totalPages || page === safePage) return;
    setCurrentPage(page);
    resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      {/* Page Hero */}
      <section className="relative overflow-hidden bg-[#0a0a0a] bg-grid-pattern py-16 border-b border-[#262626]">
        <div className="pointer-events-none absolute -top-20 right-1/3 w-80 h-80 rounded-full bg-orange-500/10 blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="section-label mb-4">مدونتنا</div>
          <h1 className="text-4xl sm:text-5xl font-black text-white mb-4">
            استكشف <span className="gradient-text">مقالاتنا</span>
          </h1>
          <p className="text-neutral-400 max-w-xl mx-auto">
            اكتشف الدروس، الأسرار، وأفضل الممارسات في التصوير الفوتوغرافي الاحترافي
          </p>
        </div>
      </section>

      {/* Sticky Search & Category Filter Bar (Built cleanly without Bootstrap navs & tabs) */}
      <section className="sticky top-20 z-40 bg-[#0a0a0a]/90 backdrop-blur-xl border-b border-[#262626]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {/* Search Input */}
          <div className="relative w-full lg:w-80 shrink-0">
            <Search className="w-4 h-4 text-neutral-500 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder="ابحث في المقالات..."
              aria-label="ابحث في المقالات"
              className="input-dark w-full pr-11 pl-10 py-2.5 text-sm"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => handleSearchChange('')}
                aria-label="مسح البحث"
                className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Category Filter Buttons */}
          <div
            role="group"
            aria-label="تصفية حسب التصنيف"
            className="flex flex-wrap items-center gap-2"
          >
            {[ALL_CATEGORY, ...categories.map((c) => c.name)].map((catName) => {
              const isSelected = selectedCategory === catName;
              const label = catName === ALL_CATEGORY ? 'جميع المقالات' : catName;

              return (
                <button
                  key={catName}
                  type="button"
                  onClick={() => handleCategoryChange(catName)}
                  aria-pressed={isSelected}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-linear-to-l from-orange-500 to-orange-600 text-white shadow-md shadow-orange-500/25'
                      : 'bg-[#161616] text-neutral-300 border border-[#262626] hover:border-orange-500/40 hover:text-white'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Results Toolbar + Posts Grid/List + Pagination */}
      <section ref={resultsRef} className="py-12 scroll-mt-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Count & Grid/List View Toggle */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <div className="flex items-center gap-3">
              <p className="text-sm text-neutral-400">
                عرض <span className="font-bold text-white">{filteredPosts.length}</span>{' '}
                مقالات
                {selectedCategory !== ALL_CATEGORY && (
                  <span>
                    {' '}
                    في تصنيف{' '}
                    <span className="text-orange-400 font-semibold">
                      {selectedCategory}
                    </span>
                  </span>
                )}
              </p>

              {(selectedCategory !== ALL_CATEGORY || searchQuery.trim()) && (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="inline-flex items-center gap-1.5 text-xs text-neutral-400 hover:text-orange-400 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  إعادة ضبط
                </button>
              )}
            </div>

            {/* Grid / List View Switcher */}
            <div className="inline-flex items-center p-1 rounded-xl bg-[#161616] border border-[#262626]">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                aria-label="عرض شبكي"
                aria-pressed={viewMode === 'grid'}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  viewMode === 'grid'
                    ? 'bg-orange-500 text-white'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                <LayoutGrid className="w-4 h-4" />
                <span>شبكي</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('list')}
                aria-label="عرض قائمة"
                aria-pressed={viewMode === 'list'}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  viewMode === 'list'
                    ? 'bg-orange-500 text-white'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                <List className="w-4 h-4" />
                <span>قائمة</span>
              </button>
            </div>
          </div>

          {/* Posts Container */}
          {paginatedPosts.length === 0 ? (
            <div className="bg-[#161616] border border-[#262626] rounded-3xl p-12 text-center max-w-lg mx-auto my-8">
              <Search className="w-10 h-10 text-orange-400 mx-auto mb-4 opacity-80" />
              <h2 className="text-xl font-bold text-white mb-2">
                لم يتم العثور على مقالات مطابقة
              </h2>
              <p className="text-sm text-neutral-400 mb-6">
                جرب تغيير كلمات البحث أو اختيار تصنيف آخر.
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="btn-primary text-sm py-2.5 px-6 cursor-pointer"
              >
                عرض جميع المقالات
              </button>
            </div>
          ) : (
            <div
              className={
                viewMode === 'grid'
                  ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7'
                  : 'flex flex-col gap-6'
              }
            >
              {paginatedPosts.map((post) => (
                <PostCard key={post.id} post={post} variant={viewMode} />
              ))}
            </div>
          )}

          {/* Pagination (BONUS) */}
          {totalPages > 1 && (
            <div className="mt-14 flex flex-col items-center gap-4">
              <nav
                aria-label="ترقيم الصفحات"
                className="inline-flex items-center gap-2"
              >
                <button
                  type="button"
                  onClick={() => handlePageChange(safePage - 1)}
                  disabled={safePage === 1}
                  aria-label="الصفحة السابقة"
                  className="w-10 h-10 rounded-xl bg-[#161616] border border-[#262626] flex items-center justify-center text-neutral-300 hover:border-orange-500/40 hover:text-white disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>

                {Array.from({ length: totalPages }, (_, index) => index + 1).map(
                  (pageNum) => {
                    const isCurrent = pageNum === safePage;
                    return (
                      <button
                        key={pageNum}
                        type="button"
                        onClick={() => handlePageChange(pageNum)}
                        aria-current={isCurrent ? 'page' : undefined}
                        className={`w-10 h-10 rounded-xl text-sm font-bold transition-all cursor-pointer ${
                          isCurrent
                            ? 'bg-linear-to-l from-orange-500 to-orange-600 text-white shadow-md shadow-orange-500/25'
                            : 'bg-[#161616] border border-[#262626] text-neutral-300 hover:border-orange-500/40 hover:text-white'
                        }`}
                      >
                        {pageNum}
                      </button>
                    );
                  }
                )}

                <button
                  type="button"
                  onClick={() => handlePageChange(safePage + 1)}
                  disabled={safePage === totalPages}
                  aria-label="الصفحة التالية"
                  className="w-10 h-10 rounded-xl bg-[#161616] border border-[#262626] flex items-center justify-center text-neutral-300 hover:border-orange-500/40 hover:text-white disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
              </nav>

              <p className="text-xs text-neutral-500">
                صفحة {safePage} من {totalPages}
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
