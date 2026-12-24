import { Component, computed, input } from '@angular/core';

export type LanyardSize = 'large' | 'hanging' | 'medium' | 'wide';

interface LanyardShape {
  width: number;
  height: number;
  /** Bagian bawah klip menumpuk di atas kartu sejauh ini. */
  overlap: number;
  strap: string;
  clip: { x: number; y: number; width: number; height: number; radius: number };
}

const SHAPES: Record<LanyardSize, LanyardShape> = {
  large: {
    width: 240,
    height: 212,
    overlap: 20,
    strap: 'M28 -8L108 184H132L212 -8H184L120 152L56 -8Z',
    clip: { x: 112, y: 176, width: 16, height: 36, radius: 4 },
  },
  // Kartu besar yang tergantung langsung dari garis header, seperti di Detail.
  hanging: {
    width: 240,
    height: 196,
    overlap: 20,
    strap: 'M32 0L108 168H132L208 0H180L120 136L60 0Z',
    clip: { x: 112, y: 160, width: 16, height: 36, radius: 4 },
  },
  medium: {
    width: 160,
    height: 140,
    overlap: 16,
    strap: 'M26 0L72 116H88L134 0H114L80 88L46 0Z',
    clip: { x: 75, y: 112, width: 10, height: 26, radius: 2 },
  },
  wide: {
    width: 120,
    height: 64,
    overlap: 16,
    strap: 'M12 0L52 48H68L108 0H92L60 38L28 0Z',
    clip: { x: 55, y: 44, width: 10, height: 20, radius: 2 },
  },
};

/** Tali dan klip kartu ID. Dipisah dari kartu supaya bisa digerakkan sendiri. */
@Component({
  selector: 'app-lanyard',
  template: `
    <svg
      [attr.width]="shape().width"
      [attr.height]="shape().height"
      [attr.viewBox]="viewBox()"
      aria-hidden="true"
    >
      <path [attr.d]="shape().strap" [attr.fill]="strapColor()" />
      <rect
        [attr.x]="shape().clip.x"
        [attr.y]="shape().clip.y"
        [attr.width]="shape().clip.width"
        [attr.height]="shape().clip.height"
        [attr.rx]="shape().clip.radius"
        [attr.fill]="clipColor()"
      />
    </svg>
  `,
  styles: `
    :host {
      position: relative;
      z-index: 1;
      display: block;
    }
    svg {
      display: block;
    }
    path {
      transition: fill 120ms linear;
    }
  `,
  host: { '[style.margin-bottom.px]': '-shape().overlap' },
})
export class Lanyard {
  readonly size = input<LanyardSize>('large');
  readonly strapColor = input('var(--color-yellow)');
  readonly clipColor = input('var(--color-muted)');

  protected readonly shape = computed(() => SHAPES[this.size()]);
  protected readonly viewBox = computed(() => `0 0 ${this.shape().width} ${this.shape().height}`);
}
