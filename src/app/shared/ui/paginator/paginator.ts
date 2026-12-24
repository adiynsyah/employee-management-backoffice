import { Component, computed, input, output } from '@angular/core';
import { Icon } from '../icon';
import { pageItems } from '../page-items/page-items';

@Component({
  selector: 'app-paginator',
  imports: [Icon],
  templateUrl: './paginator.html',
  styleUrl: './paginator.scss',
})
export class Paginator {
  readonly page = input.required<number>();
  readonly pageCount = input.required<number>();
  readonly size = input.required<number>();
  readonly sizes = input.required<readonly number[]>();
  readonly total = input.required<number>();
  /** Kata benda jamak untuk ringkasan, misalnya "11–20 of 38 employees". */
  readonly itemLabel = input('items');

  readonly pageChange = output<number>();
  readonly sizeChange = output<number>();

  protected readonly items = computed(() => pageItems(this.page(), this.pageCount()));
  protected readonly isFirst = computed(() => this.page() <= 1);
  protected readonly isLast = computed(() => this.page() >= this.pageCount());

  protected readonly summary = computed(() => {
    const total = this.total();
    if (total === 0) return `0 ${this.itemLabel()}`;
    const first = (this.page() - 1) * this.size() + 1;
    const last = Math.min(this.page() * this.size(), total);
    return `${first}–${last} of ${total} ${this.itemLabel()}`;
  });

  protected changeSize(event: Event): void {
    this.sizeChange.emit(Number((event.target as HTMLSelectElement).value));
  }
}
