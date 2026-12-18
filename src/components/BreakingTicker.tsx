import React from 'react';
import { Flame } from 'lucide-react';
import type { Article } from '../types/news';

interface BreakingTickerProps {
  articles: Article[];
  onSelectArticle: (slug: string) => void;
}

export const BreakingTicker: React.FC<BreakingTickerProps> = ({
  articles,
  onSelectArticle,
}) => {
  const breakingItems = articles.filter((a) => a.breaking);
  const items = breakingItems.length > 0 ? breakingItems : articles.slice(0, 4);

  return (
    <div className="bg-[#1E1E1E] text-white border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4 flex items-center h-9 overflow-hidden">
        <div className="flex items-center gap-1.5 bg-[#C4161C] px-2.5 py-1 rounded text-[11px] font-black uppercase tracking-wider shrink-0 mr-3">
          <Flame className="w-3.5 h-3.5 fill-amber-300 text-amber-300" />
          Plantão Inútil
        </div>
        <div className="relative flex-1 overflow-hidden pl-2">
          <div className="pointer-events-none absolute inset-y-0 left-0 w-4 bg-gradient-to-r from-[#1E1E1E] to-transparent z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-6 bg-gradient-to-l from-[#1E1E1E] to-transparent z-10" />
          <div className="animate-ticker flex items-center gap-8 text-xs font-medium text-gray-200">
            {[...items, ...items].map((item, idx) => (
              <button
                key={`${item.id}-${idx}`}
                type="button"
                onClick={() => onSelectArticle(item.slug)}
                className="inline-flex items-center gap-2 hover:text-amber-300 transition whitespace-nowrap cursor-pointer"
              >
                <span className="text-[#EF4444] font-bold uppercase">[{item.bairro}]</span>
                <span>{item.title}</span>
                <span className="text-gray-600 ml-4">•</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
