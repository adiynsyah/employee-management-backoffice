import { Component, computed, input, output } from '@angular/core';

type AriaSort = 'ascending' | 'descending' | 'none';

/** Header kolom yang bisa diurutkan. Dipasang langsung di `<th>` supaya `aria-sort` ada di tempat yang benar. */
@Component({
  selector: 'th[appSortHeader]',
  template: `
    <button type="button" (click)="toggled.emit()">
      {{ label() }}
      <svg
        width="12"
        height="16"
        viewBox="0 0 12 16"
        fill="none"
        stroke-width="2"
        aria-hidden="true"
      >
        <path d="M2 6l4-4 4 4" [attr.stroke]="sort() === 'descending' ? 'none' : 'currentColor'" />
        <path d="M2 10l4 4 4-4" [attr.stroke]="sort() === 'ascending' ? 'none' : 'currentColor'" />
      </svg>
    </button>
  `,
  styles: `
    button {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      height: 44px;
      padding: 0 var(--sort-header-padding, 12px);
      border: 0;
      border-radius: var(--radius-control);
      background: none;
      font-weight: 600;
      white-space: nowrap;

      &:hover {
        background: var(--color-desk);
      }
    }
    svg {
      flex: none;
      color: var(--color-muted);
    }
    :host([aria-sort='ascending']) svg,
    :host([aria-sort='descending']) svg {
      color: var(--color-ink);
    }
  `,
  host: { scope: 'col', '[attr.aria-sort]': 'sort()' },
})
export class SortHeader {
  readonly label = input.required<string>();
  /** Arah urutan kolom ini, atau null kalau tabel diurutkan dengan kolom lain. */
  readonly direction = input<'asc' | 'desc' | null>(null);
  readonly toggled = output();

  protected readonly sort = computed<AriaSort>(() => {
    const direction = this.direction();
    return direction === 'asc' ? 'ascending' : direction === 'desc' ? 'descending' : 'none';
  });
}
