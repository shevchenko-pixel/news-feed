import { DatePipe } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { Router } from '@angular/router';
import { Browser } from '@capacitor/browser';
import { Share } from '@capacitor/share';
import {
  IonBackButton,
  IonButton,
  IonButtons,
  IonContent,
  IonHeader,
  IonIcon,
  IonNote,
  IonTitle,
  IonToolbar,
  ToastController,
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { bookmark, bookmarkOutline, openOutline, shareSocialOutline } from 'ionicons/icons';
import { ArticleStateService } from '../../services/article-state.service';
import { BookmarksService } from '../../services/bookmarks.service';

@Component({
  selector: 'app-article',
  standalone: true,
  imports: [
    DatePipe,
    IonBackButton,
    IonButton,
    IonButtons,
    IonContent,
    IonHeader,
    IonIcon,
    IonNote,
    IonTitle,
    IonToolbar,
  ],
  templateUrl: './article.page.html',
  styleUrl: './article.page.scss',
})
export class ArticlePage {
  private readonly router = inject(Router);
  private readonly toast = inject(ToastController);
  private readonly bookmarks = inject(BookmarksService);
  readonly article = inject(ArticleStateService).current;

  /** NewsAPI обрізає content та додає «[+1234 chars]» — прибираємо цей хвіст. */
  readonly body = computed(() => {
    const a = this.article();
    const text = (a?.content ?? '').replace(/\s*\[\+\d+ chars\]$/, '').trim();
    return text || a?.description || '';
  });

  readonly saved = computed(() => {
    const a = this.article();
    return !!a && this.bookmarks.items().some((b) => b.url === a.url);
  });

  constructor() {
    addIcons({ bookmark, bookmarkOutline, openOutline, shareSocialOutline });
    // Після перезапуску застосунку вибрана стаття втрачається — повертаємося до стрічки
    if (!this.article()) {
      void this.router.navigate(['/home'], { replaceUrl: true });
    }
  }

  async openFull(): Promise<void> {
    const a = this.article();
    if (a) await Browser.open({ url: a.url });
  }

  async share(): Promise<void> {
    const a = this.article();
    if (!a) return;
    try {
      const { value } = await Share.canShare();
      if (!value) throw new Error('unsupported');
      await Share.share({ title: a.title, text: a.title, url: a.url, dialogTitle: 'Поділитися статтею' });
    } catch (e) {
      // Скасування користувачем не є помилкою
      if (e instanceof Error && /cancel/i.test(e.message)) return;
      const t = await this.toast.create({
        message: 'Поділитися на цьому пристрої неможливо',
        duration: 2000,
      });
      await t.present();
    }
  }

  async toggleBookmark(): Promise<void> {
    const a = this.article();
    if (a) await this.bookmarks.toggle(a);
  }
}
