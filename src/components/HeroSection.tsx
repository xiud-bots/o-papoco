import React from 'react';
import { Clock, MapPin, Video, Volume2 } from 'lucide-react';
import type { Article } from '../types/news';

interface HeroSectionProps {
  heroArticle: Article;
  secondaryArticles: Article[];
  onSelectArticle: (slug: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  heroArticle,
  secondaryArticles,
  onSelectArticle,
}) => {
  return (
    <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 mb-8">
      {/* Main Featured Story */}
      <article
        onClick={() => onSelectArticle(heroArticle.slug)}
        className="lg:col-span-7 bg-white rounded-lg overflow-hidden border border-gray-200 shadow-xs hover:shadow-md transition cursor-pointer group flex flex-col"
      >
        <div
          className={`relative aspect-16/10 w-full overflow-hidden ${
            heroArticle.imagePortrait
              ? 'bg-gradient-to-br from-zinc-900 via-zinc-800 to-red-950'
              : 'bg-gray-100'
          }`}
        >
          <img
            src={heroArticle.image}
            alt={heroArticle.title}
            className={`w-full h-full group-hover:scale-[1.02] transition-transform duration-300 ${
              heroArticle.imagePortrait ? 'object-contain' : 'object-cover object-top'
            }`}
          />
          <div className="absolute top-3 left-3 flex items-center gap-2">
            <span className="bg-[#C4161C] text-white text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded shadow-sm">
              {heroArticle.categoryLabel}
            </span>
            <span className="bg-black/75 backdrop-blur-xs text-white text-[11px] font-semibold px-2.5 py-1 rounded inline-flex items-center gap-1">
              <MapPin className="w-3 h-3 text-red-400" />
              {heroArticle.bairro}
            </span>
            {heroArticle.audio && (
              <span className="bg-amber-400 text-black text-[10px] font-black uppercase tracking-wider px-2 py-1 rounded inline-flex items-center gap-1 shadow-sm">
                <Volume2 className="w-3 h-3" />
                Áudio Vazado
              </span>
            )}
            {heroArticle.video && (
              <span className="bg-amber-400 text-black text-[10px] font-black uppercase tracking-wider px-2 py-1 rounded inline-flex items-center gap-1 shadow-sm">
                <Video className="w-3 h-3" />
                Vídeo Exclusivo
              </span>
            )}
          </div>
        </div>

        <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-gray-900 leading-tight group-hover:text-[#C4161C] transition-colors font-slab">
              {heroArticle.title}
            </h1>
            <p className="mt-2.5 text-sm sm:text-base text-gray-600 leading-relaxed">
              {heroArticle.subtitle}
            </p>
          </div>
          <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
            <span className="font-semibold text-gray-700">Por {heroArticle.author}</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {heroArticle.displayDate}
            </span>
          </div>
        </div>
      </article>

      {/* Two Secondary Featured Stories */}
      <div className="lg:col-span-5 flex flex-col gap-5">
        {secondaryArticles.map((article) => (
          <article
            key={article.id}
            onClick={() => onSelectArticle(article.slug)}
            className="bg-white rounded-lg overflow-hidden border border-gray-200 shadow-xs hover:shadow-md transition cursor-pointer group flex flex-col sm:flex-row lg:flex-row flex-1"
          >
            <div
              className={`relative sm:w-44 lg:w-48 aspect-16/10 sm:aspect-auto shrink-0 overflow-hidden ${
                article.imagePortrait
                  ? 'bg-gradient-to-br from-zinc-900 via-zinc-800 to-red-950'
                  : 'bg-gray-100'
              }`}
            >
              <img
                src={article.image}
                alt={article.title}
                className={`w-full h-full group-hover:scale-[1.03] transition-transform duration-300 ${
                  article.imagePortrait ? 'object-contain' : 'object-cover object-top'
                }`}
              />
              <span className="absolute top-2 left-2 bg-[#C4161C] text-white text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded">
                {article.bairro}
              </span>
            </div>
            <div className="p-4 flex flex-col justify-between flex-1">
              <div>
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#C4161C]">
                  {article.categoryLabel}
                </span>
                <h2 className="mt-1 text-base sm:text-lg font-extrabold text-gray-900 leading-snug group-hover:text-[#C4161C] transition-colors font-slab">
                  {article.title}
                </h2>
                <p className="mt-1.5 text-xs text-gray-600 line-clamp-2">
                  {article.subtitle}
                </p>
              </div>
              <div className="mt-3 flex items-center justify-between text-[11px] text-gray-500">
                <span>{article.author}</span>
                <span>{article.displayDate}</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
