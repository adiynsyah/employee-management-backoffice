import { Component, computed, inject, input, signal } from '@angular/core';
import { NavigationBehaviorOptions, Router, RouterLink } from '@angular/router';
import { Icon } from '../../../shared/ui/icon';
import { Paginator } from '../../../shared/ui/paginator/paginator';
import { SortHeader } from '../../../shared/ui/sort-header';
import { Toast } from '../../../shared/ui/toast/toast';
import { Toaster } from '../../../shared/ui/toaster/toaster';
import {
  fullName,
  ListQuery,
  nextSort,
  queryEmployees,
  SortKey,
  SortState,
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
  toQueryParams,
  toSortKey,
  toSortState,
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
  /** Baris employee yang baru disimpan. Disorot sekali, sampai filter, sort, atau halaman berubah. */
  protected readonly highlighted = signal(this.store.takeLastAdded());

  /** Perubahan yang belum sampai ke URL. Dipakai lebih dulu, supaya ketikan dan klik cepat tidak hilang. */
  private readonly pending = signal<Partial<ListQuery>>({});
  protected readonly query = computed<ListQuery>(() => ({
    name: this.name(),
    group: this.group(),
    status: this.status(),
    sort: this.sort(),
    dir: this.dir(),
    page: this.page(),
    size: this.size(),
    ...this.pending(),
  }));

  protected readonly result = computed(() => queryEmployees(this.store.employees(), this.query()));
  protected readonly activeFilterCount = computed(() => {
    const { name, group, status } = this.query();
    return [name.trim(), group, status].filter(Boolean).length;
  });
  protected readonly sortOption = computed(() => {
    const { sort, dir } = this.query();
    return sort ? `${sort}-${dir}` : '';
  });

  /** Mengetik nama mengganti entri riwayat, supaya Back tidak mundur satu huruf demi satu huruf. */
  protected search(name: string): void {
    void this.navigate({ name, page: 1 }, { replaceUrl: true, scroll: 'manual' });
  }

  protected filterBy(changes: Partial<ListQuery>): void {
    void this.navigate({ ...changes, page: 1 }, { scroll: 'manual' });
  }

  protected clearFilters(): void {
    this.filterBy({ name: '', group: '', status: '' });
  }

  protected toggleSort(key: SortKey): void {
    this.sortBy(nextSort({ key: this.query().sort, direction: this.query().dir }, key));
  }

  protected chooseSort(event: Event): void {
    this.sortBy(toSortState((event.target as HTMLSelectElement).value));
  }

  /** Kembali ke atas, supaya halaman berikutnya dibaca dari baris pertama. */
  protected goToPage(page: number): void {
    void this.navigate({ page });
  }

  /** Edit dan delete hanya contoh, jadi yang terjadi hanya notifikasi. */
  protected notify(action: EmployeeAction, employee: Employee): void {
    const verb = action === 'edit' ? 'Edit' : 'Delete';
    this.toaster.show(action, `${verb} ${fullName(employee)}`);
  }

  private sortBy({ key, direction }: SortState): void {
    this.filterBy({ sort: key, dir: direction });
  }

  private async navigate(
    changes: Partial<ListQuery>,
    options?: NavigationBehaviorOptions,
  ): Promise<void> {
    this.highlighted.set(null);
    const pending = { ...this.pending(), ...changes };
    this.pending.set(pending);
    const queryParams = toQueryParams(pending);
    await this.router.navigate([], { ...options, queryParams, queryParamsHandling: 'merge' });
    // Kalau sudah ada perubahan yang lebih baru, giliran navigasi itu yang mengosongkannya.
    if (this.pending() === pending) this.pending.set({});
  }
}
