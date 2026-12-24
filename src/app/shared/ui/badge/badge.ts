import { Component, computed, input } from '@angular/core';
import { initialsOf } from '../initials/initials';

export type BadgeSize = 'large' | 'medium' | 'mini' | 'wide';

/**
 * Kartu ID karyawan. Tanpa `color`, kartu tampil sebagai kartu Backoffice
 * dengan strip kuning, seperti di halaman Login.
 */
@Component({
  selector: 'app-badge',
  templateUrl: './badge.html',
  styleUrl: './badge.scss',
  host: {
    '[attr.data-size]': 'size()',
    '[class.brand]': '!color()',
    '[style.--strip-color]': 'color()',
  },
})
export class Badge {
  readonly size = input<BadgeSize>('large');
  readonly name = input('');
  readonly username = input('');
  readonly color = input<string>();
  readonly label = input('Backoffice');
  /** Kartu untuk orang yang tidak ditemukan: foto diganti ikon garis, bukan inisial. */
  readonly unknown = input(false);
  /** Tampil dengan warna redup selama nama belum diisi. */
  readonly namePlaceholder = input('Your name');

  protected readonly initials = computed(() => initialsOf(this.name()));
}
