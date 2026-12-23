import { Component, input, output } from '@angular/core';
import { Icon } from '../../../shared/ui/icon';

export type EmployeeAction = 'edit' | 'delete';

/** Tombol edit dan delete. Keduanya tombol contoh: data tidak berubah, hanya notifikasi yang muncul. */
@Component({
  selector: 'app-employee-actions',
  imports: [Icon],
  templateUrl: './employee-actions.html',
  // Di atas link nama yang diperluas ke seluruh baris, supaya tetap bisa diklik.
  styles: `
    :host {
      position: relative;
      z-index: 1;
      display: flex;
      justify-content: flex-end;
    }
    button:hover {
      background: var(--action-hover, var(--color-card));
    }
  `,
})
export class EmployeeActions {
  readonly name = input.required<string>();
  readonly action = output<EmployeeAction>();
}
