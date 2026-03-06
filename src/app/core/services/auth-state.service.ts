import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { AuthService } from './auth.service';

@Injectable({ providedIn: 'root' })
export class AuthStateService {
  private readonly loggedInSubject = new BehaviorSubject<boolean>(false);
  readonly loggedIn$ = this.loggedInSubject.asObservable();

  constructor(private auth: AuthService) {
    this.loggedInSubject.next(this.auth.isLoggedIn());
  }

  refresh(): void {
    this.loggedInSubject.next(this.auth.isLoggedIn());
  }

  setLoggedIn(value: boolean): void {
    this.loggedInSubject.next(value);
  }
}
