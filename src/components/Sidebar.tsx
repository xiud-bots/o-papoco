import React, { useState } from 'react';
import { BarChart3, Gauge, Tag, TrendingUp, CheckCircle2 } from 'lucide-react';
import { CLASSIFIEDS, INITIAL_POLL } from '../data/widgets';
import type { Article } from '../types/news';

interface SidebarProps {
  allArticles: Article[];
  onSelectArticle: (slug: string) => void;
}

const POLL_STORAGE_KEY = 'o-papoco-poll-vote-v1';

export const Sidebar: React.FC<SidebarProps> = ({ allArticles, onSelectArticle }) => {
  const [votedOptionId, setVotedOptionId] = useState<string | null>(() => {
    try {
      return localStorage.getItem(POLL_STORAGE_KEY);
    } catch {
      return null;
    }
  });

  const mostRead = [...allArticles].sort((a, b) => b.views - a.views).slice(0, 5);

  const pollOptions = INITIAL_POLL.options.map((opt) => ({
    ...opt,
    votes: opt.id === votedOptionId ? opt.votes + 1 : opt.votes,
  }));
  const totalVotes = pollOptions.reduce((sum, o) => sum + o.votes, 0);

  const handleVote = (optionId: string) => {
    setVotedOptionId(optionId);
    try {
      localStorage.setItem(POLL_STORAGE_KEY, optionId);
    } catch {
      // Ignore storage failures in private browsing
    }
  };

  return (
    <aside className="space-y-6">
      {/* Credibility Meter Widget */}
      <div className="bg-white rounded-lg border border-gray-200 p-4 shadow-xs">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-xs font-black uppercase tracking-wider text-gray-900 flex items-center gap-1.5">
            <Gauge className="w-4 h-4 text-[#C4161C]" />
            Termômetro da Credibilidade
          </h3>
          <span className="text-xs font-black text-[#C4161C]">0,0%</span>
        </div>
        <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden border border-gray-200">
          <div className="h-full w-0 bg-[#C4161C] rounded-full" />
        </div>
        <p className="mt-2 text-[11px] text-gray-500 leading-snug">
          Índice auditado diariamente pelo{' '}
          <strong className="text-gray-700">Instituto Tirei do Zap</strong>. Garantia total de zero
          compromisso com a realidade.
        </p>
      </div>

      {/* Mais Lidas (Por Engano) */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden shadow-xs">
        <div className="bg-[#2B2B2B] text-white px-4 py-2.5 flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-[#EF4444]" />
          <h3 className="text-xs font-black uppercase tracking-wider">
            Mais Lidas (Por Engano)
          </h3>
        </div>
        <div className="divide-y divide-gray-100">
          {mostRead.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectArticle(item.slug)}
              className="w-full text-left p-3.5 hover:bg-red-50/40 transition flex items-start gap-3 cursor-pointer group"
            >
              <span className="text-2xl font-black text-[#C4161C]/80 leading-none font-slab w-5 shrink-0">
                {idx + 1}
              </span>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                  {item.bairro}
                </span>
                <p className="text-xs sm:text-sm font-bold text-gray-800 group-hover:text-[#C4161C] leading-snug transition-colors">
                  {item.title}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Enquete Inútil da Semana */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden shadow-xs">
        <div className="bg-[#C4161C] text-white px-4 py-2.5 flex items-center gap-2">
          <BarChart3 className="w-4 h-4" />
          <h3 className="text-xs font-black uppercase tracking-wider">
            Enquete Inútil da Semana
          </h3>
        </div>
        <div className="p-4">
          <p className="text-sm font-bold text-gray-900 leading-snug mb-3">
            {INITIAL_POLL.question}
          </p>
          <div className="space-y-2">
            {pollOptions.map((opt) => {
              const pct = totalVotes > 0 ? Math.round((opt.votes / totalVotes) * 100) : 0;
              const isSelected = votedOptionId === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleVote(opt.id)}
                  className={`w-full text-left rounded-md border p-2.5 transition relative overflow-hidden cursor-pointer ${
                    isSelected
                      ? 'border-[#C4161C] bg-red-50/50'
                      : 'border-gray-200 hover:border-gray-300 bg-gray-50/60'
                  }`}
                >
                  {votedOptionId && (
                    <div
                      className={`absolute inset-y-0 left-0 transition-all duration-500 ${
                        isSelected ? 'bg-[#C4161C]/15' : 'bg-gray-200/60'
                      }`}
                      style={{ width: `${pct}%` }}
                    />
                  )}
                  <div className="relative flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-gray-800 flex items-center gap-1.5">
                      {isSelected && <CheckCircle2 className="w-3.5 h-3.5 text-[#C4161C] shrink-0" />}
                      {opt.label}
                    </span>
                    {votedOptionId && (
                      <span className="font-black text-gray-900 shrink-0">{pct}%</span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
          <p className="mt-3 text-[11px] text-gray-400 text-right">
            {votedOptionId
              ? `${totalVotes} palpites totalmente sem valor estatístico`
              : 'Clique em uma opção para palpitar'}
          </p>
        </div>
      </div>

      {/* Classificados Absurdos */}
      <div className="bg-amber-50/70 rounded-lg border border-amber-200 p-4 shadow-xs">
        <h3 className="text-xs font-black uppercase tracking-wider text-amber-900 flex items-center gap-1.5 mb-3">
          <Tag className="w-3.5 h-3.5 text-[#C4161C]" />
          Classificados do Cariri
        </h3>
        <div className="space-y-2.5">
          {CLASSIFIEDS.map((ad) => (
            <div key={ad.id} className="bg-white/90 border border-amber-200/70 rounded p-2.5">
              <p className="text-xs font-bold text-gray-900">{ad.title}</p>
              <div className="mt-1 flex items-center justify-between text-[11px]">
                <span className="text-gray-500">{ad.bairro}</span>
                <span className="font-extrabold text-[#C4161C]">{ad.price}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
};
