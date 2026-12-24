import { A11yModule } from '@angular/cdk/a11y';
import { OverlayModule } from '@angular/cdk/overlay';
import { Component, computed, ElementRef, input, model, signal, viewChild } from '@angular/core';
import { Combobox, ComboboxPopup, ComboboxWidget } from '@angular/aria/combobox';
import { Listbox, Option } from '@angular/aria/listbox';
import { FormValueControl } from '@angular/forms/signals';
import { Icon } from '../icon';

@Component({
  selector: 'app-searchable-select',
  imports: [
    A11yModule,
    Combobox,
    ComboboxPopup,
    ComboboxWidget,
    Icon,
    Listbox,
    Option,
    OverlayModule,
  ],
  templateUrl: './searchable-select.html',
  styleUrl: './searchable-select.scss',
})
export class SearchableSelect implements FormValueControl<string> {
  readonly value = model('');
  readonly options = input.required<readonly string[]>();
  readonly placeholder = input('Choose one');
  readonly touched = model(false);
  readonly invalid = input(false);
  readonly inputId = input.required<string>();
  readonly searchLabel = input('Search options');
  /** Id label di luar komponen. Nilai terpilih ikut dibacakan setelah label. */
  readonly labelledBy = input<string>();
  /** Warna penanda di samping pilihan, misalnya warna group. */
  readonly swatches = input<Readonly<Record<string, string>>>({});
  /** Pilihan tambahan di urutan pertama yang mengosongkan nilai, misalnya "All groups". */
  readonly emptyOption = input<string>();

  private readonly trigger = viewChild.required<ElementRef<HTMLButtonElement>>('trigger');

  protected readonly isOpen = signal(false);
  /** Panel dibuka ke atas kalau ruang di bawah tombol tidak cukup. Arah munculnya ikut. */
  protected readonly opensUpward = signal(false);
  protected readonly query = signal('');
  protected readonly matches = computed(() => {
    const query = this.query().trim().toLowerCase();
    const emptyOption = this.emptyOption();
    const options = emptyOption ? [emptyOption, ...this.options()] : this.options();
    return options.filter((option) => option.toLowerCase().includes(query));
  });
  protected readonly selected = computed(() => {
    const current = this.value() || this.emptyOption();
    return current ? [current] : [];
  });

  focus(): void {
    this.trigger().nativeElement.focus();
  }

  /** Listbox mengirim array kosong saat pilihan aktif tersaring oleh search, jadi diabaikan. */
  protected select([option]: string[]): void {
    if (!option) return;
    this.value.set(option === this.emptyOption() ? '' : option);
    this.close();
  }

  /** Fokus yang pindah ke panel belum berarti field ini dilewati. */
  protected leaveTrigger(): void {
    if (!this.isOpen()) this.touched.set(true);
  }

  protected close(): void {
    this.isOpen.set(false);
    this.query.set('');
    this.touched.set(true);
  }
}
