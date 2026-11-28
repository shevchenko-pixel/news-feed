export interface ArticleSource {
  id: string | null;
  name: string;
}

export interface Article {
  source: ArticleSource;
  author: string | null;
  title: string;
  description: string | null;
  url: string;
  urlToImage: string | null;
  publishedAt: string;
  content: string | null;
}

export interface NewsResponse {
  status: 'ok' | 'error';
  totalResults: number;
  articles: Article[];
  code?: string;
  message?: string;
}

export type Category =
  'general' | 'business' | 'technology' | 'sports' | 'science' | 'health' | 'entertainment';

export const CATEGORIES: { id: Category; label: string }[] = [
  { id: 'general', label: 'Головні' },
  { id: 'business', label: 'Бізнес' },
  { id: 'technology', label: 'Технології' },
  { id: 'sports', label: 'Спорт' },
  { id: 'science', label: 'Наука' },
  { id: 'health', label: 'Здоров’я' },
  { id: 'entertainment', label: 'Розваги' },
];

export const COUNTRIES: { code: string; label: string }[] = [
  { code: 'us', label: 'США' },
  { code: 'gb', label: 'Великобританія' },
  { code: 'de', label: 'Німеччина' },
  { code: 'pl', label: 'Польща' },
  { code: 'ua', label: 'Україна' },
];
