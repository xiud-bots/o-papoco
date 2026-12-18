import { useEffect, useMemo, useState } from 'react';
import { ARTICLES, CATEGORIES } from './data/articles';
import { Header } from './components/Header';
import { BreakingTicker } from './components/BreakingTicker';
import { HeroSection } from './components/HeroSection';
import { NewsFeed } from './components/NewsFeed';
import { Sidebar } from './components/Sidebar';
import { ArticleDetail } from './components/ArticleDetail';
import { Footer } from './components/Footer';
import type { BairroName, CategoryId } from './types/news';

function getSlugFromHash(): string | null {
  const hash = window.location.hash;
  if (hash.startsWith('#/noticia/')) {
    return decodeURIComponent(hash.replace('#/noticia/', ''));
  }
  return null;
}

const HERO_ARTICLE = ARTICLES.find((a) => a.featured === 'hero') ?? ARTICLES[0];
const SECONDARY_ARTICLES = (() => {
  const secs = ARTICLES.filter((a) => a.featured === 'secondary' && a.id !== HERO_ARTICLE.id);
  if (secs.length >= 2) return secs.slice(0, 2);
  return ARTICLES.filter((a) => a.id !== HERO_ARTICLE.id).slice(0, 2);
})();
const FEATURED_IDS = new Set([HERO_ARTICLE.id, ...SECONDARY_ARTICLES.map((a) => a.id)]);

export function App() {
  const [activeCategory, setActiveCategory] = useState<CategoryId>('todas');
  const [selectedBairro, setSelectedBairro] = useState<BairroName | 'Todos'>('Todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSlug, setActiveSlug] = useState<string | null>(() => getSlugFromHash());

  useEffect(() => {
    const onHashChange = () => {
      setActiveSlug(getSlugFromHash());
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigateToArticle = (slug: string) => {
    window.location.hash = `#/noticia/${encodeURIComponent(slug)}`;
    setActiveSlug(slug);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateHome = () => {
    if (window.location.hash) {
      window.location.hash = '';
    }
    setActiveSlug(null);
    setActiveCategory('todas');
    setSelectedBairro('Todos');
    setSearchQuery('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectCategory = (cat: CategoryId) => {
    if (window.location.hash) {
      window.location.hash = '';
    }
    setActiveSlug(null);
    setActiveCategory(cat);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectBairro = (bairro: BairroName | 'Todos') => {
    if (window.location.hash) {
      window.location.hash = '';
    }
    setActiveSlug(null);
    setSelectedBairro(bairro);
  };

  const activeArticle = useMemo(
    () => (activeSlug ? ARTICLES.find((a) => a.slug === activeSlug) ?? null : null),
    [activeSlug],
  );

  const isDefaultCapa =
    activeCategory === 'todas' && selectedBairro === 'Todos' && searchQuery.trim() === '';

  const filteredFeedArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return ARTICLES.filter((article) => {
      if (isDefaultCapa && FEATURED_IDS.has(article.id)) {
        return false;
      }
      if (activeCategory !== 'todas' && article.category !== activeCategory) {
        return false;
      }
      if (selectedBairro !== 'Todos' && article.bairro !== selectedBairro) {
        return false;
      }
      if (q) {
        const haystack =
          `${article.title} ${article.subtitle} ${article.bairro} ${article.categoryLabel} ${article.author}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [activeCategory, selectedBairro, searchQuery, isDefaultCapa]);

  const sectionTitle = useMemo(() => {
    if (searchQuery.trim()) {
      return `Resultados para "${searchQuery.trim()}"`;
    }
    if (activeCategory !== 'todas') {
      const catLabel = CATEGORIES.find((c) => c.id === activeCategory)?.label ?? 'Notícias';
      return selectedBairro === 'Todos' ? catLabel : `${catLabel} — ${selectedBairro}`;
    }
    if (selectedBairro !== 'Todos') {
      return `Aconteceu em ${selectedBairro}`;
    }
    return 'Últimas do Papoco em Monteiro';
  }, [activeCategory, selectedBairro, searchQuery]);

  const relatedArticles = useMemo(() => {
    if (!activeArticle) return [];
    return ARTICLES.filter((a) => a.id !== activeArticle.id).slice(0, 3);
  }, [activeArticle]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F5F7]">
      <Header
        activeCategory={activeCategory}
        searchQuery={searchQuery}
        onSelectCategory={handleSelectCategory}
        onSearchChange={(q) => {
          if (activeSlug) {
            window.location.hash = '';
            setActiveSlug(null);
          }
          setSearchQuery(q);
        }}
        onGoHome={navigateHome}
      />

      <BreakingTicker articles={ARTICLES} onSelectArticle={navigateToArticle} />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-6 sm:py-8">
        {activeArticle ? (
          <ArticleDetail
            article={activeArticle}
            relatedArticles={relatedArticles}
            onBack={navigateHome}
            onSelectArticle={navigateToArticle}
          />
        ) : (
          <>
            {isDefaultCapa && (
              <HeroSection
                heroArticle={HERO_ARTICLE}
                secondaryArticles={SECONDARY_ARTICLES}
                onSelectArticle={navigateToArticle}
              />
            )}

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-8">
                <NewsFeed
                  articles={filteredFeedArticles}
                  selectedBairro={selectedBairro}
                  onSelectBairro={handleSelectBairro}
                  onSelectArticle={navigateToArticle}
                  sectionTitle={sectionTitle}
                />
              </div>

              <div className="lg:col-span-4">
                <Sidebar allArticles={ARTICLES} onSelectArticle={navigateToArticle} />
              </div>
            </div>
          </>
        )}
      </main>

      <Footer
        onSelectBairro={(b) => {
          handleSelectBairro(b);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onGoHome={navigateHome}
      />
    </div>
  );
}

export default App;
