import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Browser } from '@capacitor/browser';
import {
  IonBackButton,
  IonButton,
  IonButtons,
  IonContent,
  IonHeader,
  IonInput,
  IonItem,
  IonList,
  IonNote,
  IonSelect,
  IonSelectOption,
  IonTitle,
  IonToolbar,
  ToastController,
} from '@ionic/angular/standalone';
import { COUNTRIES } from '../../models/article.model';
import { SettingsService } from '../../services/settings.service';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [
    FormsModule,
    IonBackButton,
    IonButton,
    IonButtons,
    IonContent,
    IonHeader,
    IonInput,
    IonItem,
    IonList,
    IonNote,
    IonSelect,
    IonSelectOption,
    IonTitle,
    IonToolbar,
  ],
  template: `
    <ion-header>
      <ion-toolbar color="primary">
        <ion-buttons slot="start"
          ><ion-back-button defaultHref="/home" text=""></ion-back-button
        ></ion-buttons>
        <ion-title>Налаштування</ion-title>
      </ion-toolbar>
    </ion-header>
    <ion-content class="ion-padding">
      <ion-list>
        <ion-item>
          <ion-input
            label="API-ключ NewsAPI"
            labelPlacement="stacked"
            type="password"
            placeholder="Вставте ключ"
            [(ngModel)]="apiKey"
          ></ion-input>
        </ion-item>
        <ion-item>
          <ion-select
            label="Країна новин"
            labelPlacement="stacked"
            [(ngModel)]="country"
            cancelText="Скасувати"
          >
            @for (c of countries; track c.code) {
              <ion-select-option [value]="c.code">{{ c.label }}</ion-select-option>
            }
          </ion-select>
        </ion-item>
      </ion-list>
      <ion-note class="hint">
        Безкоштовний ключ можна отримати на newsapi.org. Ключ зберігається лише на цьому пристрої.
      </ion-note>
      <ion-button expand="block" (click)="save()">Зберегти</ion-button>
      <ion-button expand="block" fill="outline" (click)="getKey()">Отримати ключ на newsapi.org</ion-button>
    </ion-content>
  `,
  styles: `
    .hint {
      display: block;
      margin: 16px 0;
    }
    ion-button {
      margin-top: 8px;
    }
  `,
})
export class SettingsPage {
  private readonly settings = inject(SettingsService);
  private readonly toast = inject(ToastController);
  readonly countries = COUNTRIES;
  apiKey = this.settings.apiKey();
  country = this.settings.country();

  async save(): Promise<void> {
    await this.settings.save(this.apiKey, this.country);
    const t = await this.toast.create({ message: 'Збережено', duration: 1500 });
    await t.present();
  }

  getKey(): Promise<void> {
    return Browser.open({ url: 'https://newsapi.org/register' });
  }
}
