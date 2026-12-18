import React from 'react';
import { LogoOPapoco } from './LogoOPapoco';
import { BAIRROS } from '../data/articles';
import type { BairroName } from '../types/news';

interface FooterProps {
  onSelectBairro: (bairro: BairroName) => void;
  onGoHome: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectBairro, onGoHome }) => {
  return (
    <footer className="mt-14 bg-[#222222] text-gray-300 border-t-4 border-[#C4161C]">
      <div className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <button type="button" onClick={onGoHome} className="cursor-pointer focus:outline-none">
            <LogoOPapoco className="h-14 w-auto" darkBg />
          </button>
          <p className="mt-3 text-xs text-gray-400 leading-relaxed max-w-sm">
            Portal satírico e 100% fictício de Monteiro - PB. Qualquer semelhança com fatos reais,
            pombas bancárias ou fiscais caninos é pura coincidência de calçada.
          </p>
        </div>

        <div>
          <h4 className="text-xs font-black uppercase tracking-wider text-white mb-3">
            Cobertura Sem Sentido por Bairro
          </h4>
          <div className="flex flex-wrap gap-2">
            {BAIRROS.map((bairro) => (
              <button
                key={bairro}
                type="button"
                onClick={() => onSelectBairro(bairro)}
                className="text-xs bg-white/10 hover:bg-[#C4161C] text-gray-200 hover:text-white px-2.5 py-1 rounded transition cursor-pointer"
              >
                {bairro}
              </button>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-xs font-black uppercase tracking-wider text-white mb-3">
            Expediente Duvidoso
          </h4>
          <ul className="text-xs text-gray-400 space-y-1.5">
            <li>
              <strong className="text-gray-200">Direção Geral:</strong> Ninguém Assumiu
            </li>
            <li>
              <strong className="text-gray-200">Checagem de Fatos:</strong> Desativada desde 2026
            </li>
            <li>
              <strong className="text-gray-200">Sede:</strong> Banco da Praça João Pessoa, s/n
            </li>
          </ul>
        </div>
      </div>

      <div className="bg-[#181818] py-3.5 px-4 text-center text-[11px] text-gray-500">
        © 2026 O Papoco — Notícias sem nenhuma credibilidade · Monteiro, Paraíba.
      </div>
    </footer>
  );
};
