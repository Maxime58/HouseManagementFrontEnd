import { Component } from '@angular/core';
import { LoaderService } from './core/services/loader.service';
import { ErrorService } from './core/services/error.service';

import { RouterLink, RouterLinkActive, RouterOutlet, Router } from '@angular/router';
import { AsyncPipe, CommonModule } from '@angular/common';
import { AuthService } from './core/services/auth.service';
import { AuthStateService } from './core/services/auth-state.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive, AsyncPipe],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  loading$ = this.loader.loading$;
  error$ = this.errors.error$;

  loggedIn$ = this.authState.loggedIn$;

  constructor(
    private auth: AuthService,
    private authState: AuthStateService,
    private router: Router,
    private loader: LoaderService,
    public errors: ErrorService
  ) {}

  logout(): void {
    this.auth.logout();
    this.authState.setLoggedIn(false);
    this.router.navigate(['/login']);
  }
}
