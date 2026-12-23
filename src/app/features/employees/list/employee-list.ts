import { Component, computed, inject, input, signal } from '@angular/core';
import { NavigationBehaviorOptions, Params, Router, RouterLink } from '@angular/router';
import { Icon } from '../../../shared/ui/icon';
import { Paginator } from '../../../shared/ui/paginator';
import { SortHeader } from '../../../shared/ui/sort-header';
import { Toast } from '../../../shared/ui/toast';
import { Toaster } from '../../../shared/ui/toaster';
import {
  filterEmployees,
  fullName,
  nextSort,
  paginate,
  SortDirection,
  sortEmployees,
  SortKey,
} from '../data/employee-query';
import { EmployeeStore } from '../data/employee-store';
import { Employee } from '../data/employee.model';
import { EmployeeAction } from './employee-actions';
import { EmployeeCard } from './employee-card';
import { EmployeeFilter } from './employee-filter';
import { EmployeeRow } from './employee-row';
import { COLUMNS, SORT_OPTIONS } from './list-options';
import {
  PAGE_SIZES,
  toDirection,
  toGroup,
  toPage,
  toPageSize,
  toSortKey,
  toStatus,
  toText,
} from './list-params';

/**
 * Filter, sort, dan halaman disimpan di URL, bukan di komponen.
 * Karena itu hasil search tetap ada setelah membuka Detail, refresh, dan tombol Back.
 */
@Component({
  selector: 'app-employee-list',
  imports: [
    EmployeeCard,
    EmployeeFilter,
    EmployeeRow,
    Icon,
    Paginator,
    RouterLink,
    SortHeader,
    Toast,
  ],
  templateUrl: './employee-list.html',
  styleUrl: './employee-list.scss',
})
export class EmployeeList {
  protected readonly store = inject(EmployeeStore);
  protected readonly toaster = inject(Toaster);
  private readonly router = inject(Router);

  // Diisi router dari URL, misalnya /employees?name=ayu&group=Sales&page=2
  readonly name = input('', { transform: toText });
  readonly group = input('', { transform: toGroup });
  readonly status = input('', { transform: toStatus });
  readonly sort = input(null, { transform: toSortKey });
  readonly dir = input('asc', { transform: toDirection });
  readonly page = input(1, { transform: toPage });
  readonly size = input(PAGE_SIZES[0], { transform: toPageSize });

  protected readonly columns = COLUMNS;
  protected readonly sortOptions = SORT_OPTIONS;
  protected readonly pageSizes = PAGE_SIZES;
  protected readonly filtersOpen = signal(false);

  private readonly filtered = computed(() =>
    filterEmployees(this.store.employees(), {
      name: this.name(),
      group: this.group(),
      status: this.status(),
    }),
  );
  private readonly sorted = computed(() => sortEmployees(this.filtered(), this.sort(), this.dir()));

  protected readonly total = computed(() => this.filtered().length);
  protected readonly pageCount = computed(() => Math.max(1, Math.ceil(this.total() / this.size())));
  // Halaman di luar jangkauan, misalnya ?page=999, menampilkan halaman terakhir.
  protected readonly currentPage = computed(() => Math.min(this.page(), this.pageCount()));
  protected readonly rows = computed(() =>
    paginate(this.sorted(), this.currentPage(), this.size()),
  );

  protected readonly activeFilterCount = computed(
    () => [this.name().trim(), this.group(), this.status()].filter(Boolean).length,
  );
  protected readonly sortOption = computed(() =>
    this.sort() ? `${this.sort()}-${this.dir()}` : '',
  );

  /** Mengetik nama mengganti entri riwayat, supaya Back tidak mundur satu huruf demi satu huruf. */
  protected filterBy(changes: Params, isTyping = false): void {
    this.navigate({ ...changes, page: null }, { replaceUrl: isTyping, scroll: 'manual' });
  }

  protected clearFilters(): void {
    this.filterBy({ name: null, group: null, status: null });
  }

  protected toggleSort(key: SortKey): void {
    const next = nextSort({ key: this.sort(), direction: this.dir() }, key);
    this.sortBy(next.key, next.direction);
  }

  /** Nilai pilihan "Sort by" di ponsel berbentuk "basicSalary-desc". */
  protected chooseSort(event: Event): void {
    const [key, direction] = (event.target as HTMLSelectElement).value.split('-');
    this.sortBy(toSortKey(key), toDirection(direction));
  }

  protected changePageSize(size: number): void {
    this.filterBy({ size: size === PAGE_SIZES[0] ? null : size });
  }

  /** Kembali ke atas, supaya halaman berikutnya dibaca dari baris pertama. */
  protected goToPage(page: number): void {
    this.navigate({ page: page > 1 ? page : null });
  }

  /** Edit dan delete hanya contoh, jadi yang terjadi hanya notifikasi. */
  protected notify(action: EmployeeAction, employee: Employee): void {
    const verb = action === 'edit' ? 'Edit' : 'Delete';
    this.toaster.show(action, `${verb} ${fullName(employee)}`);
  }

  private sortBy(key: SortKey | null, direction: SortDirection): void {
    this.filterBy({ sort: key, dir: key && direction === 'desc' ? 'desc' : null });
  }

  /** Nilai kosong dihapus dari URL supaya alamatnya tetap pendek. */
  private navigate(changes: Params, options?: NavigationBehaviorOptions): void {
    const queryParams = Object.fromEntries(
      Object.entries(changes).map(([key, value]) => [key, value === '' ? null : value]),
    );
    void this.router.navigate([], { ...options, queryParams, queryParamsHandling: 'merge' });
  }
}
