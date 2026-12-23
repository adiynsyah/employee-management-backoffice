import { computed, Service, signal } from '@angular/core';

const DEMO_ACCOUNT = { username: 'admin', password: 'admin123' };
const SESSION_KEY = 'employee-backoffice.session';

/** Sesi disimpan di sessionStorage supaya bertahan saat refresh, tetapi hilang saat tab ditutup. */
@Service()
export class Auth {
  private readonly session = signal(sessionStorage.getItem(SESSION_KEY));
  readonly username = this.session.asReadonly();
  readonly isLoggedIn = computed(() => this.session() !== null);

  /** Keyboard ponsel sering menambah spasi setelah username, jadi spasi di ujung diabaikan. */
  login(username: string, password: string): boolean {
    const isValid = username.trim() === DEMO_ACCOUNT.username && password === DEMO_ACCOUNT.password;
    if (isValid) {
      sessionStorage.setItem(SESSION_KEY, DEMO_ACCOUNT.username);
      this.refresh();
    }
    return isValid;
  }

  /** Membaca ulang sesi, misalnya saat browser memulihkan halaman lama dari cache. */
  refresh(): void {
    this.session.set(sessionStorage.getItem(SESSION_KEY));
  }

  logout(): void {
    sessionStorage.removeItem(SESSION_KEY);
    this.refresh();
  }
}
