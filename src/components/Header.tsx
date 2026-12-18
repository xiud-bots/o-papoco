import React, { useState } from 'react';
import { MapPin, Search, Sun, X, Send, ShieldAlert } from 'lucide-react';
import { LogoOPapoco } from './LogoOPapoco';
import { CATEGORIES } from '../data/articles';
import type { CategoryId } from '../types/news';

interface HeaderProps {
  activeCategory: CategoryId;
  searchQuery: string;
  onSelectCategory: (cat: CategoryId) => void;
  onSearchChange: (q: string) => void;
  onGoHome: () => void;
}

const TODAY_FORMATTED = new Intl.DateTimeFormat('pt-BR', {
  weekday: 'long',
  day: '2-digit',
  month: 'long',
  year: 'numeric',
}).format(new Date());

export const Header: React.FC<HeaderProps> = ({
  activeCategory,
  searchQuery,
  onSelectCategory,
  onSearchChange,
  onGoHome,
}) => {
  const [showTipModal, setShowTipModal] = useState(false);
  const [tipSent, setTipSent] = useState(false);
  const [tipText, setTipText] = useState('');

  const handleSendTip = (e: React.FormEvent) => {
    e.preventDefault();
    if (!tipText.trim()) return;
    setTipSent(true);
    setTipText('');
  };

  return (
    <header className="bg-white border-b border-gray-200 shadow-xs">
      {/* Top utility bar */}
      <div className="bg-[#262626] text-gray-200 text-xs">
        <div className="max-w-7xl mx-auto px-4 py-1.5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3 flex-wrap">
            <span className="inline-flex items-center gap-1 font-semibold text-white">
              <MapPin className="w-3.5 h-3.5 text-[#E11D48]" />
              Monteiro - PB
            </span>
            <span className="text-gray-400 hidden sm:inline">•</span>
            <span className="capitalize text-gray-300 hidden sm:inline">{TODAY_FORMATTED}</span>
            <span className="text-gray-400 hidden md:inline">•</span>
            <span className="hidden md:inline-flex items-center gap-1.5 text-amber-300">
              <Sun className="w-3.5 h-3.5" />
              34°C · Vento duvidoso no Cariri
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1 text-[11px] bg-red-950/70 text-red-200 border border-red-800/60 px-2 py-0.5 rounded-full font-medium">
              <ShieldAlert className="w-3 h-3 text-red-400" />
              Credibilidade: 0,0%
            </span>
          </div>
        </div>
      </div>

      {/* Brand + Search bar */}
      <div className="max-w-7xl mx-auto px-4 py-3.5 flex flex-col md:flex-row items-center justify-between gap-4">
        <button
          type="button"
          onClick={onGoHome}
          className="cursor-pointer focus:outline-none group transition-transform hover:scale-[1.01]"
          title="Voltar para a capa de O Papoco"
        >
          <LogoOPapoco className="h-16 sm:h-20 w-auto" />
        </button>

        <div className="w-full md:w-auto flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
          <div className="relative flex-1 sm:w-72 md:w-80">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Buscar boato, bairro ou absurdo..."
              className="w-full pl-9 pr-8 py-2 text-sm bg-gray-50 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#C4161C]/30 focus:border-[#C4161C] transition"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700 cursor-pointer"
                aria-label="Limpar busca"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => {
              setTipSent(false);
              setShowTipModal(true);
            }}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-sm font-bold text-white bg-[#2B2B2B] hover:bg-[#111111] rounded-md transition cursor-pointer shrink-0"
          >
            <Send className="w-3.5 h-3.5 text-[#EF4444]" />
            Enviar Boato
          </button>
        </div>
      </div>

      {/* Red Editorial Navigation Bar */}
      <nav className="bg-[#C4161C] text-white border-t border-red-800/40">
        <div className="max-w-7xl mx-auto px-4 flex items-center flex-nowrap md:flex-wrap lg:flex-nowrap gap-0.5 overflow-x-auto no-scrollbar">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategory(cat.id)}
                className={`px-3 py-2.5 text-xs font-bold uppercase tracking-wide whitespace-nowrap transition cursor-pointer border-b-3 ${
                  isActive
                    ? 'bg-[#990F14] border-white text-white'
                    : 'border-transparent text-red-50 hover:bg-[#AD1217] hover:text-white'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </nav>

      {/* Modal "Enviar Boato" */}
      {showTipModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4">
          <div className="bg-white rounded-lg max-w-md w-full p-6 shadow-2xl border border-gray-200">
            <div className="flex items-start justify-between gap-3 mb-3">
              <div>
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#C4161C]">
                  Canal Zero de Apuração
                </span>
                <h3 className="text-xl font-black text-gray-900">
                  Mande uma fofoca de Monteiro
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowTipModal(false)}
                className="text-gray-400 hover:text-gray-700 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {tipSent ? (
              <div className="bg-red-50 border border-red-200 rounded-md p-4 text-sm text-gray-800 space-y-2">
                <p className="font-bold text-[#C4161C]">
                  Boato arquivado com total irresponsabilidade!
                </p>
                <p>
                  Nossa equipe promete não checar nenhum fato. Se tiver qualquer prova real,
                  favor jogar fora para não atrapalhar a matéria.
                </p>
                <button
                  type="button"
                  onClick={() => setShowTipModal(false)}
                  className="mt-2 px-4 py-1.5 bg-[#2B2B2B] text-white text-xs font-bold rounded cursor-pointer"
                >
                  Fechar
                </button>
              </div>
            ) : (
              <form onSubmit={handleSendTip} className="space-y-3">
                <p className="text-xs text-gray-600">
                  Viu um cachorro de óculos na Vila Popular ou um poste pensando na vida no Centro?
                  Conte aqui (não garantimos publicação, nem coerência).
                </p>
                <textarea
                  rows={4}
                  required
                  value={tipText}
                  onChange={(e) => setTipText(e.target.value)}
                  placeholder="Ex: Ouvi dizer que o carro do ovo começou a vender poesia no Jardim Boa Vista..."
                  className="w-full p-2.5 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#C4161C]/30 focus:border-[#C4161C]"
                />
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setShowTipModal(false)}
                    className="px-3.5 py-2 text-xs font-bold text-gray-600 hover:bg-gray-100 rounded cursor-pointer"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 text-xs font-bold text-white bg-[#C4161C] hover:bg-[#990F14] rounded cursor-pointer"
                  >
                    Enviar sem checar
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
