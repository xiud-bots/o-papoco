import React from 'react';
import { Clock, MapPin, MessageSquare, ArrowRight, Video, Volume2 } from 'lucide-react';
import { BAIRROS } from '../data/articles';
import type { Article, BairroName } from '../types/news';

interface NewsFeedProps {
  articles: Article[];
  selectedBairro: BairroName | 'Todos';
  onSelectBairro: (bairro: BairroName | 'Todos') => void;
  onSelectArticle: (slug: string) => void;
  sectionTitle: string;
}

export const NewsFeed: React.FC<NewsFeedProps> = ({
  articles,
  selectedBairro,
  onSelectBairro,
  onSelectArticle,
  sectionTitle,
}) => {
  return (
    <div>
      {/* Section Header + Bairro Filter Pills */}
      <div className="mb-5 pb-3 border-b-2 border-[#C4161C] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-6 bg-[#C4161C] rounded-xs inline-block" />
          <h2 className="text-xl font-black uppercase tracking-tight text-gray-900 font-slab">
            {sectionTitle}
          </h2>
          <span className="text-xs font-bold text-gray-500 bg-gray-200 px-2 py-0.5 rounded-full">
            {articles.length}
          </span>
        </div>
      </div>

      {/* Bairro Filter Strip */}
      <div className="mb-6 flex items-center gap-1.5 flex-wrap">
        <span className="text-xs font-bold text-gray-500 uppercase mr-1 flex items-center gap-1">
          <MapPin className="w-3.5 h-3.5 text-[#C4161C]" />
          Bairro:
        </span>
        <button
          type="button"
          onClick={() => onSelectBairro('Todos')}
          className={`px-2.5 py-1 rounded-full text-xs font-bold transition cursor-pointer ${
            selectedBairro === 'Todos'
              ? 'bg-[#2B2B2B] text-white'
              : 'bg-white text-gray-700 border border-gray-300 hover:border-[#C4161C] hover:text-[#C4161C]'
          }`}
        >
          Todos
        </button>
        {BAIRROS.map((bairro) => (
          <button
            key={bairro}
            type="button"
            onClick={() => onSelectBairro(bairro)}
            className={`px-2.5 py-1 rounded-full text-xs font-bold transition cursor-pointer ${
              selectedBairro === bairro
                ? 'bg-[#C4161C] text-white'
                : 'bg-white text-gray-700 border border-gray-300 hover:border-[#C4161C] hover:text-[#C4161C]'
            }`}
          >
            {bairro}
          </button>
        ))}
      </div>

      {/* News Cards */}
      {articles.length === 0 ? (
        <div className="bg-white border border-gray-200 rounded-lg p-10 text-center">
          <p className="text-lg font-bold text-gray-800">
            Nenhum boato encontrado com esse filtro.
          </p>
          <p className="text-sm text-gray-500 mt-1">
            Ou o bairro está misteriosamente calmo hoje, ou nossa redação ainda não inventou nada por lá.
          </p>
          <button
            type="button"
            onClick={() => onSelectBairro('Todos')}
            className="mt-4 px-4 py-2 bg-[#C4161C] text-white text-xs font-bold uppercase rounded cursor-pointer hover:bg-[#990F14]"
          >
            Ver todos os bairros
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {articles.map((article) => (
            <article
              key={article.id}
              onClick={() => onSelectArticle(article.slug)}
              className="bg-white rounded-lg border border-gray-200 overflow-hidden shadow-xs hover:shadow-md transition cursor-pointer group flex flex-col sm:flex-row"
            >
              <div className="relative sm:w-64 aspect-16/10 sm:aspect-auto shrink-0 overflow-hidden bg-gray-100">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-300"
                />
                <span className="absolute bottom-2 left-2 bg-black/75 text-white text-[10px] font-bold px-2 py-0.5 rounded inline-flex items-center gap-1">
                  <MapPin className="w-2.5 h-2.5 text-red-400" />
                  {article.bairro}
                </span>
              </div>

              <div className="p-4 sm:p-5 flex flex-col justify-between flex-1">
                <div>
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#C4161C]">
                      {article.categoryLabel}
                    </span>
                    {article.audio && (
                      <span className="text-[10px] font-black uppercase bg-amber-100 text-amber-900 border border-amber-300 px-1.5 py-0.5 rounded inline-flex items-center gap-1">
                        <Volume2 className="w-3 h-3 text-[#C4161C]" />
                        Áudio
                      </span>
                    )}
                    {article.video && (
                      <span className="text-[10px] font-black uppercase bg-amber-100 text-amber-900 border border-amber-300 px-1.5 py-0.5 rounded inline-flex items-center gap-1">
                        <Video className="w-3 h-3 text-[#C4161C]" />
                        Vídeo
                      </span>
                    )}
                    <span className="text-gray-300">•</span>
                    <span className="text-[11px] text-gray-500 inline-flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {article.displayDate}
                    </span>
                  </div>
                  <h3 className="text-lg font-extrabold text-gray-900 leading-snug group-hover:text-[#C4161C] transition-colors font-slab">
                    {article.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-gray-600 line-clamp-2 leading-relaxed">
                    {article.subtitle}
                  </p>
                </div>

                <div className="mt-3 pt-2.5 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
                  <div className="flex items-center gap-3">
                    <span className="font-medium text-gray-700">Por {article.author}</span>
                    {article.comments && article.comments.length > 0 && (
                      <span className="inline-flex items-center gap-1 text-gray-400">
                        <MessageSquare className="w-3.5 h-3.5" />
                        {article.comments.length}
                      </span>
                    )}
                  </div>
                  <span className="inline-flex items-center gap-1 font-bold text-[#C4161C] group-hover:translate-x-0.5 transition-transform">
                    Ler boato <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};
