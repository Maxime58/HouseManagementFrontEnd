import { Injectable } from '@angular/core';
import { Client, IMessage } from '@stomp/stompjs';
import SockJS from 'sockjs-client';
import { Subject } from 'rxjs';

export interface ShoppingUpdateMessage {
  type: 'ADD' | 'UPDATE' | 'DELETE';
  familyId: string;
  item: any;
}

@Injectable({ providedIn: 'root' })
export class WebSocketService {
  private client?: Client;
  private connected = false;
  private shoppingUpdatesSubject = new Subject<ShoppingUpdateMessage>();
  readonly shoppingUpdates$ = this.shoppingUpdatesSubject.asObservable();
  private tasksUpdatesSubject = new Subject<ShoppingUpdateMessage>();
  readonly tasksUpdates$ = this.tasksUpdatesSubject.asObservable();

  connect(): void {
    if (this.connected) return;
    this.client = new Client({
      webSocketFactory: () => new SockJS('/ws'),
      reconnectDelay: 5000
    });

    this.client.onConnect = () => {
      this.connected = true;
    };

    this.client.onStompError = () => {
      this.connected = false;
    };

    this.client.activate();
  }

  subscribeShopping(familyId: string): void {
    if (!this.client) {
      this.connect();
    }
    const target = `/topic/shopping/${familyId}`;
    const trySubscribe = () => {
      if (!this.client || !this.client.connected) {
        setTimeout(trySubscribe, 500);
        return;
      }
      this.client.subscribe(target, (message: IMessage) => {
        try {
          const payload = JSON.parse(message.body);
          this.shoppingUpdatesSubject.next(payload);
        } catch {
          // ignore invalid payloads
        }
      });
    };
    trySubscribe();
  }

  subscribeTasks(familyId: string): void {
    if (!this.client) {
      this.connect();
    }
    const target = `/topic/tasks/${familyId}`;
    const trySubscribe = () => {
      if (!this.client || !this.client.connected) {
        setTimeout(trySubscribe, 500);
        return;
      }
      this.client.subscribe(target, (message: IMessage) => {
        try {
          const payload = JSON.parse(message.body);
          this.tasksUpdatesSubject.next(payload);
        } catch {
          // ignore invalid payloads
        }
      });
    };
    trySubscribe();
  }
}
