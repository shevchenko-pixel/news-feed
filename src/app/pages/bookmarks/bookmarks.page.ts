import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import {
  IonBackButton,
  IonButton,
  IonButtons,
  IonContent,
  IonHeader,
  IonIcon,
  IonItem,
  IonLabel,
  IonList,
  IonNote,
  IonThumbnail,
  IonTitle,
  IonToolbar,
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { trashOutline } from 'ionicons/icons';
import { Article } from '../../models/article.model';
import { ArticleStateService } from '../../services/article-state.service';
import { BookmarksService } from '../../services/bookmarks.service';

@Component({
  selector: 'app-bookmarks',
  standalone: true,
  imports: [
    IonBackButton,
    IonButton,
    IonButtons,
    IonContent,
    IonHeader,
    IonIcon,
    IonItem,
    IonLabel,
    IonList,
    IonNote,
    IonThumbnail,
    IonTitle,
    IonToolbar,
  ],
  template: `
    <ion-header>
      <ion-toolbar color="primary">
        <ion-buttons slot="start"
          ><ion-back-button defaultHref="/home" text=""></ion-back-button
        ></ion-buttons>
        <ion-title>Закладки</ion-title>
      </ion-toolbar>
    </ion-header>
    <ion-content>
      @if (bookmarks.items().length === 0) {
        <p class="empty">Збережених статей поки немає</p>
      } @else {
        <ion-list>
          @for (a of bookmarks.items(); track a.url) {
            <ion-item>
              @if (a.urlToImage) {
                <ion-thumbnail slot="start"><img [src]="a.urlToImage" alt="" loading="lazy" /></ion-thumbnail>
              }
              <ion-label class="ion-text-wrap" (click)="open(a)">
                <h2>{{ a.title }}</h2>
                <ion-note>{{ a.source.name }}</ion-note>
              </ion-label>
              <ion-button
                slot="end"
                fill="clear"
                color="medium"
                aria-label="Видалити"
                (click)="bookmarks.toggle(a)"
              >
                <ion-icon slot="icon-only" name="trash-outline"></ion-icon>
              </ion-button>
            </ion-item>
          }
        </ion-list>
      }
    </ion-content>
  `,
  styles: `
    .empty {
      text-align: center;
      padding: 48px 16px;
      color: var(--ion-color-medium);
    }
    ion-thumbnail {
      --size: 72px;
      --border-radius: 8px;
    }
  `,
})
export class BookmarksPage {
  readonly bookmarks = inject(BookmarksService);
  private readonly state = inject(ArticleStateService);
  private readonly router = inject(Router);

  constructor() {
    addIcons({ trashOutline });
  }

  open(article: Article): void {
    this.state.current.set(article);
    void this.router.navigate(['/article']);
  }
}
