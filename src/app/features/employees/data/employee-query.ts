import { Employee } from './employee.model';

export const SORT_KEYS = ['name', 'email', 'group', 'status', 'basicSalary'] as const;
export type SortKey = (typeof SORT_KEYS)[number];
export type SortDirection = 'asc' | 'desc';

export interface FilterValues {
  name: string;
  group: string;
  status: string;
}

/** Semua yang menentukan isi List. Nama field-nya sama dengan yang ada di URL. */
export interface ListQuery extends FilterValues {
  sort: SortKey | null;
  dir: SortDirection;
  page: number;
  size: number;
}

export interface ListResult {
  rows: Employee[];
  total: number;
  page: number;
  pageCount: number;
}

export interface SortState {
  key: SortKey | null;
  direction: SortDirection;
}

export function fullName(employee: Employee): string {
  return `${employee.firstName} ${employee.lastName}`;
}

/** Aturan AND: filter yang kosong dilewati, sisanya harus cocok semua. */
export function filterEmployees(employees: Employee[], filter: FilterValues): Employee[] {
  const name = filter.name.trim().toLowerCase();
  return employees.filter(
    (employee) =>
      fullName(employee).toLowerCase().includes(name) &&
      (!filter.group || employee.group === filter.group) &&
      (!filter.status || employee.status === filter.status),
  );
}

export function sortEmployees(
  employees: Employee[],
  key: SortKey | null,
  direction: SortDirection,
): Employee[] {
  if (!key) return employees;
  const sign = direction === 'asc' ? 1 : -1;
  return [...employees].sort((a, b) => sign * compare(sortValue(a, key), sortValue(b, key)));
}

/** Klik header kolom yang sama: naik, turun, lalu kembali ke urutan awal. */
export function nextSort(current: SortState, key: SortKey): SortState {
  if (current.key !== key) return { key, direction: 'asc' };
  if (current.direction === 'asc') return { key, direction: 'desc' };
  return { key: null, direction: 'asc' };
}

export function paginate<T>(items: T[], page: number, size: number): T[] {
  return items.slice((page - 1) * size, page * size);
}

/** Halaman di luar jangkauan, misalnya ?page=999, menjadi halaman terakhir. */
export function queryEmployees(employees: Employee[], query: ListQuery): ListResult {
  const found = filterEmployees(employees, query);
  const sorted = sortEmployees(found, query.sort, query.dir);
  const pageCount = Math.max(1, Math.ceil(found.length / query.size));
  const page = Math.min(query.page, pageCount);
  return { rows: paginate(sorted, page, query.size), total: found.length, page, pageCount };
}

function sortValue(employee: Employee, key: SortKey): string | number {
  return key === 'name' ? fullName(employee) : employee[key];
}

function compare(a: string | number, b: string | number): number {
  return typeof a === 'number' && typeof b === 'number'
    ? a - b
    : String(a).localeCompare(String(b), 'id');
}
