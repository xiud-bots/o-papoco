export type CategoryId =
  | 'todas'
  | 'monteiro'
  | 'bairros'
  | 'politica-calcada'
  | 'policial-leve'
  | 'clima-acude'
  | 'esportes-duvidosos';

export type BairroName =
  | 'Centro'
  | 'Vila Santa Maria'
  | 'Vila Popular'
  | 'Alto da Bela Vista'
  | 'Jardim Boa Vista'
  | 'Lourdinha'
  | 'Vila Nova'
  | 'Zona Rural';

export interface ArticleComment {
  id: string;
  author: string;
  bairro: BairroName;
  timeAgo: string;
  text: string;
  likes: number;
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: Exclude<CategoryId, 'todas'>;
  categoryLabel: string;
  bairro: BairroName;
  publishedAt: string;
  displayDate: string;
  readTime: string;
  author: string;
  authorRole: string;
  image: string;
  imageCaption: string;
  imagePortrait?: boolean;
  gallery?: { src: string; caption: string; portrait?: boolean }[];
  audio?: {
    title: string;
    oggSrc: string;
    mp3Src?: string;
    transcript?: string;
  };
  video?: {
    title: string;
    src: string;
    poster?: string;
    portrait?: boolean;
    caption?: string;
  };
  featured?: 'hero' | 'secondary';
  breaking?: boolean;
  views: number;
  content: string[];
  editorNote?: string;
  comments?: ArticleComment[];
}

export interface PollOption {
  id: string;
  label: string;
  votes: number;
}
