import { Injectable, signal } from '@angular/core';
import { Article } from '../models/article.model';

/** Передає вибрану статтю зі списку на екран перегляду. */
@Injectable({ providedIn: 'root' })
export class ArticleStateService {
  readonly current = signal<Article | null>(null);
}
