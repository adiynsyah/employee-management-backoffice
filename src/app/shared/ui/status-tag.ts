import { Component, input } from '@angular/core';

/** Label status employee. Bentuknya berbeda tiap status supaya tidak bergantung pada warna saja. */
@Component({
  selector: 'app-status-tag',
  template: '{{ status() }}',
  styles: `
    :host {
      display: inline-block;
      padding: 3px 12px;
      border: 1px solid var(--color-blue);
      border-radius: var(--radius-control);
      background: var(--color-card);
      color: var(--color-blue);
      font-size: 14px;
      line-height: 20px;
      font-weight: 600;
      white-space: nowrap;
    }
    :host([data-status='Permanent']) {
      background: var(--color-blue);
      color: var(--color-card);
    }
    :host([data-status='Probation']) {
      border: 1px dashed var(--color-ink);
      color: var(--color-ink);
    }
    :host([data-status='Inactive']) {
      border-color: var(--color-desk);
      background: var(--color-desk);
      color: var(--color-muted);
    }
  `,
  host: { '[attr.data-status]': 'status()' },
})
export class StatusTag {
  readonly status = input.required<string>();
}
