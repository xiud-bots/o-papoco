import React, { useState } from 'react';
import {
  ArrowLeft,
  Check,
  Clock,
  MapPin,
  MessageSquare,
  Share2,
  ShieldOff,
  ThumbsUp,
  Laugh,
  Sparkles,
  Video,
  Volume2,
} from 'lucide-react';
import type { Article, ArticleComment, BairroName } from '../types/news';
import { BAIRROS } from '../data/articles';

interface ArticleDetailProps {
  article: Article;
  relatedArticles: Article[];
  onBack: () => void;
  onSelectArticle: (slug: string) => void;
}

export const ArticleDetail: React.FC<ArticleDetailProps> = ({
  article,
  relatedArticles,
  onBack,
  onSelectArticle,
}) => {
  const [copied, setCopied] = useState(false);
  const [reaction, setReaction] = useState<string | null>(null);
  const [localComments, setLocalComments] = useState<ArticleComment[]>(() => {
    try {
      const saved = localStorage.getItem(`o-papoco-comments-${article.id}`);
      return saved ? [...(article.comments ?? []), ...JSON.parse(saved)] : article.comments ?? [];
    } catch {
      return article.comments ?? [];
    }
  });
  const [commentAuthor, setCommentAuthor] = useState('');
  const [commentBairro, setCommentBairro] = useState<BairroName>(article.bairro);
  const [commentText, setCommentText] = useState('');

  const handleShare = async () => {
    const shareUrl = `${window.location.origin}/noticia/${encodeURIComponent(article.slug)}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = shareUrl;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
      } finally {
        document.body.removeChild(textarea);
      }
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    const newComment: ArticleComment = {
      id: `local-${Date.now()}`,
      author: commentAuthor.trim() || 'Morador Anônimo',
      bairro: commentBairro,
      timeAgo: 'agora mesmo',
      text: commentText.trim(),
      likes: 1,
    };
    const updated = [...localComments, newComment];
    setLocalComments(updated);
    setCommentText('');
    try {
      const existing = localStorage.getItem(`o-papoco-comments-${article.id}`);
      const parsed = existing ? JSON.parse(existing) : [];
      localStorage.setItem(
        `o-papoco-comments-${article.id}`,
        JSON.stringify([...parsed, newComment]),
      );
    } catch {
      // ignore storage errors
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Breadcrumb & Back */}
      <div className="mb-4 flex items-center justify-between gap-3 flex-wrap">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-sm font-bold text-[#C4161C] hover:text-[#990F14] cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Voltar para a capa
        </button>

        <div className="flex items-center gap-2 text-xs text-gray-500">
          <span>Monteiro - PB</span>
          <span>/</span>
          <span className="font-semibold text-gray-700">{article.categoryLabel}</span>
          <span>/</span>
          <span className="font-semibold text-[#C4161C]">{article.bairro}</span>
        </div>
      </div>

      {/* Main Article Card */}
      <article className="bg-white rounded-lg border border-gray-200 shadow-xs overflow-hidden">
        <div className="p-6 sm:p-8">
          {/* Badges */}
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span className="bg-[#C4161C] text-white text-xs font-extrabold uppercase tracking-wider px-2.5 py-1 rounded">
              {article.categoryLabel}
            </span>
            <span className="bg-gray-100 text-gray-800 text-xs font-bold px-2.5 py-1 rounded inline-flex items-center gap-1 border border-gray-200">
              <MapPin className="w-3.5 h-3.5 text-[#C4161C]" />
              {article.bairro}
            </span>
            <span className="bg-amber-50 text-amber-900 text-xs font-semibold px-2.5 py-1 rounded inline-flex items-center gap-1 border border-amber-200">
              <ShieldOff className="w-3.5 h-3.5 text-amber-700" />
              Veracidade: 0%
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-2xl sm:text-4xl font-black text-gray-900 leading-tight font-slab">
            {article.title}
          </h1>
          <p className="mt-3 text-base sm:text-lg text-gray-600 leading-relaxed">
            {article.subtitle}
          </p>

          {/* Author & Share Row */}
          <div className="mt-6 py-3.5 border-y border-gray-100 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#2B2B2B] text-white flex items-center justify-center font-black text-sm">
                {article.author.slice(0, 2).toUpperCase()}
              </div>
              <div>
                <p className="text-sm font-bold text-gray-900">Por {article.author}</p>
                <p className="text-xs text-gray-500">
                  {article.authorRole} · <Clock className="w-3 h-3 inline mb-0.5" />{' '}
                  {article.displayDate} · {article.readTime}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold border border-gray-300 rounded-md hover:bg-gray-50 text-gray-700 cursor-pointer transition"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-green-600" />
                  Link copiado!
                </>
              ) : (
                <>
                  <Share2 className="w-3.5 h-3.5 text-[#C4161C]" />
                  Espalhar no Zap
                </>
              )}
            </button>
          </div>

          {/* Feature Media (Video or Photo) */}
          {article.video ? (
            <figure className="my-6">
              <div className="rounded-lg border-2 border-[#C4161C]/30 bg-[#1F1F1F] text-white overflow-hidden shadow-sm">
                <div className="bg-[#C4161C] px-4 py-2 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider">
                    <Video className="w-4 h-4" />
                    {article.video.title}
                  </span>
                  <span className="text-[10px] font-bold uppercase bg-black/30 px-2 py-0.5 rounded-full shrink-0">
                    Vídeo Exclusivo
                  </span>
                </div>
                <div className="p-3 sm:p-4 flex justify-center bg-black">
                  <video
                    controls
                    playsInline
                    preload="metadata"
                    poster={article.video.poster ?? article.image}
                    className={
                      article.video.portrait
                        ? 'max-h-[540px] w-auto max-w-full rounded bg-black'
                        : 'w-full rounded bg-black'
                    }
                  >
                    <source src={article.video.src} type="video/mp4" />
                    Seu navegador não suporta reprodução de vídeo.
                  </video>
                </div>
              </div>
              <figcaption className="mt-2 text-xs text-gray-500 italic text-center">
                {article.video.caption ?? article.imageCaption} — Vídeo: Plantão Noturno / O Papoco
              </figcaption>
            </figure>
          ) : (
            <figure className="my-6">
              <div
                className={
                  article.imagePortrait
                    ? 'max-w-sm mx-auto rounded-lg overflow-hidden border border-gray-200 bg-gray-100'
                    : 'rounded-lg overflow-hidden border border-gray-200 bg-gray-100 aspect-16/9'
                }
              >
                <img
                  src={article.image}
                  alt={article.title}
                  className={
                    article.imagePortrait
                      ? 'w-full h-auto object-cover'
                      : 'w-full h-full object-cover object-top'
                  }
                />
              </div>
              <figcaption
                className={`mt-2 text-xs text-gray-500 italic ${
                  article.imagePortrait ? 'text-center' : ''
                }`}
              >
                {article.imageCaption} — Foto: Arquivo Imaginário / O Papoco
              </figcaption>
            </figure>
          )}

          {/* Leaked Audio Player */}
          {article.audio && (
            <div className="my-6 rounded-lg border-2 border-[#C4161C]/30 bg-[#1F1F1F] text-white overflow-hidden shadow-sm">
              <div className="bg-[#C4161C] px-4 py-2 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider">
                  <Volume2 className="w-4 h-4" />
                  {article.audio.title}
                </span>
                <span className="text-[10px] font-bold uppercase bg-black/30 px-2 py-0.5 rounded-full">
                  Arquivo Vazado
                </span>
              </div>
              <div className="p-4 space-y-3">
                <audio controls preload="metadata" className="w-full">
                  <source src={article.audio.oggSrc} type="audio/ogg" />
                  {article.audio.mp3Src && (
                    <source src={article.audio.mp3Src} type="audio/mpeg" />
                  )}
                  Seu navegador não suporta reprodução de áudio.
                </audio>
                {article.audio.transcript && (
                  <div className="bg-black/35 border border-white/10 rounded p-3 text-xs text-gray-200 leading-relaxed">
                    <span className="font-bold uppercase tracking-wider text-red-400 block mb-1">
                      Transcrição do áudio:
                    </span>
                    “{article.audio.transcript}”
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Article Body */}
          <div className="space-y-4 text-gray-800 text-base sm:text-[17px] leading-relaxed font-editorial">
            {article.content.map((para, index) => (
              <React.Fragment key={index}>
                <p>{para}</p>
                {index === 1 && article.gallery && article.gallery.length > 0 && (
                  <div className="my-6 space-y-5 not-italic">
                    {article.gallery.map((item, gIdx) => (
                      <figure
                        key={gIdx}
                        className={
                          item.portrait
                            ? 'max-w-xs mx-auto bg-gray-50 p-3 rounded-lg border border-gray-200 shadow-xs'
                            : 'bg-gray-50 p-3 rounded-lg border border-gray-200 shadow-xs'
                        }
                      >
                        <div className="rounded overflow-hidden bg-gray-100">
                          <img
                            src={item.src}
                            alt={item.caption}
                            className="w-full h-auto object-cover"
                          />
                        </div>
                        <figcaption className="mt-2 text-xs text-gray-600 italic font-sans leading-snug">
                          {item.caption}
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>

          {/* Editor's Note */}
          {article.editorNote && (
            <div className="mt-7 bg-red-50/70 border-l-4 border-[#C4161C] p-4 rounded-r-md">
              <p className="text-xs font-black uppercase tracking-wider text-[#C4161C] mb-1">
                Nota da Redação (Que Ninguém Pediu)
              </p>
              <p className="text-sm text-gray-800 italic">{article.editorNote}</p>
            </div>
          )}

          {/* Reader Reactions */}
          <div className="mt-8 pt-6 border-t border-gray-200">
            <p className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-3">
              Qual foi sua reação ao ler essa bobagem?
            </p>
            <div className="flex flex-wrap gap-2">
              {[
                { id: 'ri', label: 'Kkkk absurdo', icon: Laugh },
                { id: 'acreditei', label: 'Quase acreditei', icon: Sparkles },
                { id: 'justo', label: 'Justo demais', icon: ThumbsUp },
              ].map((btn) => {
                const Icon = btn.icon;
                const active = reaction === btn.id;
                return (
                  <button
                    key={btn.id}
                    type="button"
                    onClick={() => setReaction(btn.id)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold border transition cursor-pointer ${
                      active
                        ? 'bg-[#C4161C] text-white border-[#C4161C]'
                        : 'bg-gray-50 text-gray-700 border-gray-200 hover:border-[#C4161C]'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    {btn.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </article>

      {/* Neighborhood Comments */}
      <section className="mt-8 bg-white rounded-lg border border-gray-200 p-6 shadow-xs">
        <h3 className="text-base font-black text-gray-900 flex items-center gap-2 mb-4 font-slab">
          <MessageSquare className="w-4 h-4 text-[#C4161C]" />
          Reações do Bairro ({localComments.length})
        </h3>

        <form onSubmit={handleAddComment} className="mb-6 bg-gray-50 p-4 rounded-lg border border-gray-200 space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              type="text"
              value={commentAuthor}
              onChange={(e) => setCommentAuthor(e.target.value)}
              placeholder="Seu nome ou apelido na rua"
              className="px-3 py-2 text-sm bg-white border border-gray-300 rounded-md focus:outline-none focus:border-[#C4161C]"
            />
            <select
              value={commentBairro}
              onChange={(e) => setCommentBairro(e.target.value as BairroName)}
              className="px-3 py-2 text-sm bg-white border border-gray-300 rounded-md focus:outline-none focus:border-[#C4161C]"
            >
              {BAIRROS.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
          </div>
          <textarea
            rows={2}
            required
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            placeholder="Deixe seu comentário sem embasamento..."
            className="w-full px-3 py-2 text-sm bg-white border border-gray-300 rounded-md focus:outline-none focus:border-[#C4161C]"
          />
          <div className="flex justify-end">
            <button
              type="submit"
              className="px-4 py-1.5 text-xs font-bold text-white bg-[#2B2B2B] hover:bg-[#111] rounded cursor-pointer"
            >
              Comentar
            </button>
          </div>
        </form>

        <div className="space-y-3">
          {localComments.length === 0 ? (
            <p className="text-sm text-gray-500 italic">
              Ninguém opinou ainda. Seja o primeiro a falar besteira!
            </p>
          ) : (
            localComments.map((c) => (
              <div key={c.id} className="p-3.5 rounded-md border border-gray-100 bg-gray-50/70">
                <div className="flex items-center justify-between text-xs mb-1">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-gray-900">{c.author}</span>
                    <span className="text-[10px] font-bold bg-red-100 text-[#C4161C] px-1.5 py-0.5 rounded">
                      {c.bairro}
                    </span>
                  </div>
                  <span className="text-gray-400">{c.timeAgo}</span>
                </div>
                <p className="text-sm text-gray-700">{c.text}</p>
              </div>
            ))
          )}
        </div>
      </section>

      {/* Related Stories */}
      {relatedArticles.length > 0 && (
        <section className="mt-8">
          <h3 className="text-lg font-black uppercase tracking-tight text-gray-900 mb-4 font-slab flex items-center gap-2">
            <span className="w-2 h-5 bg-[#C4161C] inline-block rounded-xs" />
            Leia Também (Outras Perdas de Tempo)
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {relatedArticles.map((rel) => (
              <article
                key={rel.id}
                onClick={() => onSelectArticle(rel.slug)}
                className="bg-white rounded-lg border border-gray-200 overflow-hidden shadow-xs hover:shadow-md transition cursor-pointer group"
              >
                <div className="aspect-16/10 bg-gray-100 overflow-hidden">
                  <img
                    src={rel.image}
                    alt={rel.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-3.5">
                  <span className="text-[10px] font-extrabold uppercase text-[#C4161C]">
                    {rel.bairro}
                  </span>
                  <h4 className="mt-1 text-sm font-bold text-gray-900 group-hover:text-[#C4161C] leading-snug line-clamp-3">
                    {rel.title}
                  </h4>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
