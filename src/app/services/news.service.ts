import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Preferences } from '@capacitor/preferences';
import { firstValueFrom } from 'rxjs';
import { Article, Category, NewsResponse } from '../models/article.model';
import { NetworkService } from './network.service';
import { SettingsService } from './settings.service';

const BASE_URL = 'https://newsapi.org/v2/top-headlines';
export const PAGE_SIZE = 20;

export type NewsErrorKind = 'no-key' | 'offline' | 'invalid-key' | 'rate-limit' | 'unknown';

export class NewsError extends Error {
  constructor(
    readonly kind: NewsErrorKind,
    message: string,
  ) {
    super(message);
  }
}

export interface NewsPage {
  articles: Article[];
  totalResults: number;
  fromCache: boolean;
}

@Injectable({ providedIn: 'root' })
export class NewsService {
  private readonly http = inject(HttpClient);
  private readonly settings = inject(SettingsService);
  private readonly network = inject(NetworkService);

  /** Отримує сторінку топ-новин. Без мережі повертає кеш першої сторінки, якщо він є. */
  async getTopHeadlines(category: Category, page: number, query = ''): Promise<NewsPage> {
    const apiKey = this.settings.apiKey();
    if (!apiKey) {
      throw new NewsError('no-key', 'Не вказано API-ключ NewsAPI');
    }
    const country = this.settings.country();
    const cacheKey = `cache.${country}.${category}`;
    const cacheable = page === 1 && !query;

    if (!this.network.online()) {
      return this.fromCacheOrThrow(cacheKey, cacheable);
    }

    const params: Record<string, string> = {
      country,
      category,
      page: String(page),
      pageSize: String(PAGE_SIZE),
    };
    if (query) params['q'] = query;

    try {
      const res = await firstValueFrom(
        this.http.get<NewsResponse>(BASE_URL, { params, headers: { 'X-Api-Key': apiKey } }),
      );
      const articles = res.articles.filter((a) => a.title && a.title !== '[Removed]');
      if (cacheable) {
        await Preferences.set({
          key: cacheKey,
          value: JSON.stringify({ articles, total: res.totalResults }),
        });
      }
      return { articles, totalResults: res.totalResults, fromCache: false };
    } catch (e) {
      const err = this.mapError(e);
      // Мережа зникла під час запиту: показуємо збережені новини, якщо вони є
      if (err.kind === 'offline' && cacheable) {
        return this.fromCacheOrThrow(cacheKey, cacheable);
      }
      throw err;
    }
  }

  private async fromCacheOrThrow(key: string, cacheable: boolean): Promise<NewsPage> {
    if (cacheable) {
      const { value } = await Preferences.get({ key });
      if (value) {
        const parsed = JSON.parse(value) as { articles: Article[]; total: number };
        return { articles: parsed.articles, totalResults: parsed.total, fromCache: true };
      }
    }
    throw new NewsError('offline', 'Немає інтернет-з’єднання');
  }

  private mapError(e: unknown): NewsError {
    if (e instanceof HttpErrorResponse) {
      if (e.status === 401) return new NewsError('invalid-key', 'Невірний API-ключ');
      if (e.status === 429) return new NewsError('rate-limit', 'Перевищено ліміт запитів NewsAPI');
      if (e.status === 0) return new NewsError('offline', 'Не вдалося з’єднатися із сервером');
    }
    return new NewsError('unknown', 'Не вдалося завантажити новини');
  }
}
