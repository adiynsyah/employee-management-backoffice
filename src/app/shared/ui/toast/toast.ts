import { Component, input, output } from '@angular/core';
import { Icon } from '../icon';

export type ToastKind = 'edit' | 'delete' | 'saved';

/** Notifikasi singkat. Kapan muncul dan hilangnya diatur oleh `Toaster`. */
@Component({
  selector: 'app-toast',
  imports: [Icon],
  templateUrl: './toast.html',
  styleUrl: './toast.scss',
  host: { '[attr.data-kind]': 'kind()' },
})
export class Toast {
  readonly kind = input.required<ToastKind>();
  readonly message = input.required<string>();
  readonly closed = output();
}
