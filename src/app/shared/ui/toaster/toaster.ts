import { Service, signal } from '@angular/core';
import { ToastKind } from '../toast/toast';

const TOAST_DURATION_MS = 4000;

/** Mengatur satu notifikasi yang sedang tampil. Bisa dipanggil dari halaman mana pun. */
@Service()
export class Toaster {
  private readonly toast = signal<{ kind: ToastKind; message: string } | null>(null);
  readonly current = this.toast.asReadonly();
  private timer?: ReturnType<typeof setTimeout>;

  show(kind: ToastKind, message: string): void {
    clearTimeout(this.timer);
    this.toast.set({ kind, message });
    this.timer = setTimeout(() => this.toast.set(null), TOAST_DURATION_MS);
  }

  dismiss(): void {
    clearTimeout(this.timer);
    this.toast.set(null);
  }
}
