import { DatePipe } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import {
  InfiniteScrollCustomEvent,
  IonButton,
  IonButtons,
  IonContent,
  IonHeader,
  IonIcon,
  IonInfiniteScroll,
  IonInfiniteScrollContent,
  IonItem,
  IonLabel,
  IonList,
  IonNote,
  IonRefresher,
  IonRefresherContent,
  IonSearchbar,
  IonSegment,
  IonSegmentButton,
  IonSpinner,
  IonThumbnail,
  IonTitle,
  IonToolbar,
  RefresherCustomEvent,
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { bookmarksOutline, cloudOfflineOutline, settingsOutline } from 'ionicons/icons';
import { Article, CATEGORIES, Category } from '../../models/article.model';
import { ArticleStateService } from '../../services/article-state.service';
import { NetworkService } from '../../services/network.service';
import { NewsError, NewsService } from '../../services/news.service';
import { SettingsService } from '../../services/settings.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    DatePipe,
    IonButton,
    IonButtons,
    IonContent,
    IonHeader,
    IonIcon,
    IonInfiniteScroll,
    IonInfiniteScrollContent,
    IonItem,
    IonLabel,
    IonList,
    IonNote,
    IonRefresher,
    IonRefresherContent,
    IonSearchbar,
    IonSegment,
    IonSegmentButton,
    IonSpinner,
    IonThumbnail,
    IonTitle,
    IonToolbar,
  ],
  templateUrl: './home.page.html',
  styleUrl: './home.page.scss',
})
export class HomePage implements OnInit {
  private readonly news = inject(NewsService);
  private readonly router = inject(Router);
  private readonly state = inject(ArticleStateService);
  readonly network = inject(NetworkService);
  readonly settings = inject(SettingsService);

  readonly categories = CATEGORIES;
  readonly category = signal<Category>('general');
  readonly articles = signal<Article[]>([]);
  readonly loading = signal(false);
  readonly error = signal<NewsError | null>(null);
  readonly fromCache = signal(false);
  query = '';
  private page = 1;
  private total = 0;

  constructor() {
    addIcons({ bookmarksOutline, settingsOutline, cloudOfflineOutline });
  }

  ngOnInit(): void {
    void this.load(true);
  }

  /** Перезавантажує стрічку, якщо змінилися ключ або країна на екрані налаштувань. */
  ionViewWillEnter(): void {
    if (this.error()?.kind === 'no-key' && this.settings.apiKey()) {
      void this.load(true);
    }
  }

  async load(reset: boolean): Promise<void> {
    if (reset) {
      this.page = 1;
      this.loading.set(true);
    } else {
      this.page += 1;
    }
    try {
      const res = await this.news.getTopHeadlines(this.category(), this.page, this.query.trim());
      this.articles.update((prev) => (reset ? res.articles : [...prev, ...res.articles]));
      this.total = res.totalResults;
      this.fromCache.set(res.fromCache);
      this.error.set(null);
    } catch (e) {
      if (reset) this.articles.set([]);
      else this.page -= 1;
      this.error.set(e instanceof NewsError ? e : new NewsError('unknown', 'Не вдалося завантажити новини'));
    } finally {
      this.loading.set(false);
    }
  }

  onCategoryChange(value: string | number | undefined): void {
    if (!value || value === this.category()) return;
    this.category.set(value as Category);
    void this.load(true);
  }

  onSearch(event: Event): void {
    this.query = (event as CustomEvent<{ value?: string | null }>).detail.value ?? '';
    void this.load(true);
  }

  async refresh(event: RefresherCustomEvent): Promise<void> {
    await this.load(true);
    await event.target.complete();
  }

  async loadMore(event: InfiniteScrollCustomEvent): Promise<void> {
    if (!this.hasMore()) {
      await event.target.complete();
      return;
    }
    await this.load(false);
    await event.target.complete();
  }

  hasMore(): boolean {
    return !this.fromCache() && this.articles().length < this.total;
  }

  open(article: Article): void {
    this.state.current.set(article);
    void this.router.navigate(['/article']);
  }

  go(path: string): void {
    void this.router.navigate([path]);
  }
}
