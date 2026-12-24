import { Component, inject } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { Auth } from '../auth/auth';

@Component({
  selector: 'app-shell',
  imports: [RouterOutlet],
  template: `
    <header class="brand-bar">
      <div class="bar">
        <span class="app-name">Employee Backoffice</span>
        <div class="account">
          <span class="username">{{ auth.username() }}</span>
          <button type="button" (click)="logout()">Log out</button>
        </div>
      </div>
    </header>
    <main>
      <router-outlet />
    </main>
  `,
  styleUrl: './shell.scss',
  host: { '(window:pageshow)': 'checkSession($event)' },
})
export class Shell {
  protected readonly auth = inject(Auth);
  private readonly router = inject(Router);

  /** Tombol Back bisa memulihkan halaman lama lengkap dengan isinya, jadi sesinya dicek lagi. */
  protected checkSession(event: PageTransitionEvent): void {
    if (!event.persisted) return;
    this.auth.refresh();
    if (!this.auth.isLoggedIn()) void this.router.navigateByUrl('/login', { replaceUrl: true });
  }

  /** replaceUrl supaya tombol Back tidak kembali ke halaman yang butuh login. */
  protected logout(): void {
    this.auth.logout();
    void this.router.navigateByUrl('/login', { replaceUrl: true });
  }
}
