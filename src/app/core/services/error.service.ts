import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface UiError {
  message: string;
  detail?: string;
}

@Injectable({ providedIn: 'root' })
export class ErrorService {
  private readonly errorSubject = new BehaviorSubject<UiError | null>(null);
  readonly error$ = this.errorSubject.asObservable();

  set(message: string, detail?: string): void {
    this.errorSubject.next({ message, detail });
  }

  clear(): void {
    this.errorSubject.next(null);
  }
}
