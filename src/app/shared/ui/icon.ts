import { Component, computed, input } from '@angular/core';

/** Ikon garis. Ukuran kanvasnya sama dengan ukuran tampilnya, supaya tebal garis selalu 2 px. */
const ICONS = {
  calendar: { size: 20, path: 'M3 5h14v12H3zM3 9h14M7 2v4M13 2v4' },
  chevron: { size: 16, path: 'M3 6l5 5 5-5' },
  close: { size: 16, path: 'M3 3l10 10M13 3L3 13' },
  delete: { size: 20, path: 'M3 5h14M8 5V3h4v2M5 5l1 12h8l1-12' },
  edit: { size: 20, path: 'M3 17l1-4L14 3l3 3L7 16z' },
  next: { size: 20, path: 'M8 4l6 6-6 6' },
  previous: { size: 20, path: 'M12 4l-6 6 6 6' },
  saved: { size: 20, path: 'M3 10l5 5 9-10' },
} as const;

export type IconName = keyof typeof ICONS;

/** Dipasang di `<svg>`, jadi posisi dan warnanya tetap diatur oleh komponen pemakainya. */
@Component({
  selector: 'svg[appIcon]',
  template: '<svg:path [attr.d]="icon().path" />',
  host: {
    'aria-hidden': 'true',
    fill: 'none',
    stroke: 'currentColor',
    'stroke-width': '2',
    '[attr.width]': 'icon().size',
    '[attr.height]': 'icon().size',
    '[attr.viewBox]': '"0 0 " + icon().size + " " + icon().size',
  },
})
export class Icon {
  readonly appIcon = input.required<IconName>();
  protected readonly icon = computed(() => ICONS[this.appIcon()]);
}
