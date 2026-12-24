import { Component, computed, ElementRef, input, model, viewChild } from '@angular/core';
import { FormValueControl } from '@angular/forms/signals';

/** Cukup untuk gaji sampai ratusan miliar, dan masih di bawah batas angka aman JavaScript. */
const MAX_DIGITS = 12;
/** Nominal yang disalin dari aplikasi ini berakhiran ",00". Tanpa dibuang, nilainya jadi seratus kali lipat. */
const DECIMALS = /,\d{2}\s*$/;

/** Input angka yang memberi titik ribuan saat mengetik, misalnya 12.500.000. Nilainya tetap number. */
@Component({
  selector: 'app-salary-input',
  template: `
    <span class="prefix" aria-hidden="true">Rp.</span>
    <input
      #box
      type="text"
      inputmode="numeric"
      autocomplete="off"
      placeholder="0"
      class="control"
      [id]="inputId()"
      [attr.aria-describedby]="inputId() + '-error'"
      [attr.aria-invalid]="touched() && invalid()"
      [value]="text()"
      (input)="type(box, $event)"
      (blur)="touched.set(true)"
    />
  `,
  styles: `
    :host {
      position: relative;
      display: block;
    }
    .prefix {
      position: absolute;
      top: 10px;
      left: 13px;
      color: var(--color-muted);
      pointer-events: none;
    }
    .control {
      padding-left: 48px;
    }
    .control[aria-invalid='true'] {
      padding-left: 47px;
    }
  `,
})
export class SalaryInput implements FormValueControl<number | null> {
  readonly value = model<number | null>(null);
  readonly touched = model(false);
  readonly invalid = input(false);
  readonly inputId = input.required<string>();

  private readonly box = viewChild.required<ElementRef<HTMLInputElement>>('box');
  protected readonly text = computed(() => formatThousands(this.value()));

  focus(): void {
    this.box().nativeElement.focus();
  }

  protected type(box: HTMLInputElement, event: Event): void {
    if ((event as InputEvent).inputType === 'insertFromPaste') {
      box.value = box.value.replace(DECIMALS, '');
    }
    const digitsBeforeCaret = onlyDigits(box.value.slice(0, box.selectionStart ?? 0)).length;
    const digits = onlyDigits(box.value).slice(0, MAX_DIGITS);

    this.value.set(digits ? Number(digits) : null);
    box.value = this.text();

    const caret = findCaret(box.value, digitsBeforeCaret);
    box.setSelectionRange(caret, caret);
  }
}

function onlyDigits(text: string): string {
  return text.replace(/\D/g, '');
}

function formatThousands(value: number | null): string {
  return value === null ? '' : value.toLocaleString('id-ID');
}

/** Titik ribuan bisa bertambah atau hilang, jadi posisi kursor dihitung dari jumlah angka di kirinya. */
function findCaret(text: string, digitsBefore: number): number {
  let seen = 0;
  for (let position = 0; position < text.length; position++) {
    if (seen === digitsBefore) return position;
    if (text[position] !== '.') seen++;
  }
  return text.length;
}
