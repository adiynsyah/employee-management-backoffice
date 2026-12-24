import { Component, computed, Directive, ElementRef, inject, input } from '@angular/core';
import { FieldTree, FormField } from '@angular/forms/signals';

/** Error dari Angular Material tidak membawa pesan. Hanya jenis ini yang perlu pesan sendiri. */
const MATERIAL_MESSAGES: Record<string, string> = {
  matDatepickerParse: 'Use the format dd/mm/yyyy.',
};

/** Label di atas, input di tengah, pesan error di bawah. Ruang error selalu ada supaya form tidak melompat. */
@Component({
  selector: 'app-field',
  template: `
    <label [id]="inputId() + '-label'" [for]="inputId()">{{ label() }}</label>
    <ng-content />
    <span class="error" [id]="inputId() + '-error'">{{ error() }}</span>
  `,
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      gap: 4px;
      min-width: 0;
    }
    label {
      font-size: 14px;
      line-height: 20px;
      font-weight: 600;
    }
    .error {
      min-height: 20px;
      font-size: 14px;
      line-height: 20px;
      font-weight: 600;
      color: var(--color-delete);
    }
  `,
})
export class Field {
  readonly label = input.required<string>();
  readonly inputId = input.required<string>();
  readonly field = input.required<FieldTree<unknown>>();

  /**
   * Error baru muncul setelah field disentuh atau setelah Save ditekan.
   * Datepicker ikut menambah error tanpa pesan, jadi yang diambil error pertama yang punya pesan.
   */
  protected readonly error = computed(() => {
    const state = this.field()();
    if (!state.touched()) return '';
    return (
      state
        .errors()
        .map((error) => error.message ?? MATERIAL_MESSAGES[error.kind])
        .find(Boolean) ?? ''
    );
  });
}

/** Menghubungkan input bawaan browser dengan pesan errornya, supaya pembaca layar ikut membacakan. */
@Directive({
  selector: 'input[formField], select[formField], textarea[formField]',
  host: {
    '[attr.aria-invalid]': 'isInvalid()',
    '[attr.aria-describedby]': 'errorId',
  },
})
export class FieldState {
  private readonly formField = inject(FormField);
  protected readonly errorId = `${inject<ElementRef<HTMLElement>>(ElementRef).nativeElement.id}-error`;
  protected readonly isInvalid = computed(() => {
    const state = this.formField.state();
    return state.touched() && state.invalid();
  });
}
