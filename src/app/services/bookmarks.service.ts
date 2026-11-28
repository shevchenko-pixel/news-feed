import { Injectable, signal } from '@angular/core';
import { Preferences } from '@capacitor/preferences';
import { Haptics, ImpactStyle } from '@capacitor/haptics';
import { Article } from '../models/article.model';

const KEY = 'bookmarks';

/** Збережені статті: переживають закриття застосунку (Preferences). */
@Injectable({ providedIn: 'root' })
export class BookmarksService {
  readonly items = signal<Article[]>([]);

  async load(): Promise<void> {
    const { value } = await Preferences.get({ key: KEY });
    try {
      this.items.set(value ? (JSON.parse(value) as Article[]) : []);
    } catch {
      this.items.set([]);
    }
  }

  has(article: Article): boolean {
    return this.items().some((a) => a.url === article.url);
  }

  async toggle(article: Article): Promise<void> {
    const next = this.has(article)
      ? this.items().filter((a) => a.url !== article.url)
      : [article, ...this.items()];
    this.items.set(next);
    await Preferences.set({ key: KEY, value: JSON.stringify(next) });
    // Тактильний відгук; на пристроях без вібромотора або у браузері помилка ігнорується
    try {
      await Haptics.impact({ style: ImpactStyle.Light });
    } catch {
      /* haptics недоступні */
    }
  }
}
