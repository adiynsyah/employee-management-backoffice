import { Component, computed, inject, signal } from '@angular/core';
import { FieldTree, form, FormField, FormRoot, pattern, required } from '@angular/forms/signals';
import { Router } from '@angular/router';
import { Auth } from '../../core/auth/auth';
import { Badge } from '../../shared/ui/badge/badge';
import { Lanyard } from '../../shared/ui/lanyard';
import { nameFromUsername } from './name-from-username';

interface Credentials {
  username: string;
  password: string;
}

interface Attempt {
  credentials: Credentials;
  rejected: boolean;
}

/** required() menerima teks yang isinya hanya spasi. */
const HAS_TEXT = /\S/;
const REJECTED_MESSAGE = 'Username or password is incorrect.';

@Component({
  selector: 'app-login',
  imports: [Badge, FormField, FormRoot, Lanyard],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  private readonly auth = inject(Auth);
  private readonly router = inject(Router);

  private readonly credentials = signal<Credentials>({ username: '', password: '' });

  /** Isi form saat Login terakhir ditekan. Pesan hanya tampil selama isinya belum diubah. */
  private readonly attempt = signal<Attempt | null>(null);

  private readonly rejections = signal(0);
  /** Berganti tiap login ditolak, supaya kartu menggeleng lagi walaupun isinya sama. */
  protected readonly shake = computed(() => {
    const count = this.rejections();
    if (count === 0) return null;
    return count % 2 ? 'odd' : 'even';
  });

  protected readonly loginForm = form(
    this.credentials,
    (path) => {
      required(path.username, { message: 'Enter your username.' });
      pattern(path.username, HAS_TEXT, { message: 'Enter your username.' });
      required(path.password, { message: 'Enter your password.' });
    },
    {
      submission: {
        action: async () => this.logIn(),
        onInvalid: (field) => {
          this.attempt.set({ credentials: this.credentials(), rejected: false });
          field().errorSummary().at(0)?.fieldTree().focusBoundControl();
        },
      },
    },
  );

  /** Kartu ikut berubah karena nama diturunkan dari model form. */
  protected readonly displayName = computed(() => nameFromUsername(this.credentials().username));
  protected readonly username = computed(() => this.credentials().username.trim());

  private readonly isAttemptShown = computed(
    () => this.attempt()?.credentials === this.credentials(),
  );
  protected readonly usernameError = computed(() =>
    this.isAttemptShown() ? firstMessage(this.loginForm.username) : '',
  );
  protected readonly passwordError = computed(() => {
    if (!this.isAttemptShown()) return '';
    return this.attempt()?.rejected ? REJECTED_MESSAGE : firstMessage(this.loginForm.password);
  });

  private async logIn(): Promise<void> {
    const credentials = this.credentials();
    const rejected = !this.auth.login(credentials.username, credentials.password);
    this.attempt.set({ credentials, rejected });
    if (rejected) this.rejections.update((count) => count + 1);
    else await this.router.navigateByUrl('/employees');
  }
}

function firstMessage(field: FieldTree<string>): string {
  return field().errors()[0]?.message ?? '';
}
