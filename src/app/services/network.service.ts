import { Injectable, signal } from '@angular/core';
import { Network } from '@capacitor/network';

/** Стан інтернет-з’єднання (плагін Capacitor Network). */
@Injectable({ providedIn: 'root' })
export class NetworkService {
  readonly online = signal(true);

  async init(): Promise<void> {
    const status = await Network.getStatus();
    this.online.set(status.connected);
    await Network.addListener('networkStatusChange', (s) => this.online.set(s.connected));
  }
}
