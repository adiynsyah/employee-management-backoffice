import { SORT_KEYS, SortDirection, SortKey } from '../data/employee-query';
import { EMPLOYEE_GROUPS, EMPLOYEE_STATUSES } from '../data/employee.model';

export const PAGE_SIZES = [10, 25, 50, 100] as const;

// Isi URL bisa diketik siapa saja, jadi nilai yang tidak dikenal dikembalikan ke nilai awal.
/** Kunci yang ditulis dua kali (?name=a&name=b) dikirim router sebagai array. */
export function toText(value?: string | string[]): string {
  return typeof value === 'string' ? value : '';
}

export function toGroup(value?: string): string {
  return EMPLOYEE_GROUPS.find((group) => group === value) ?? '';
}

export function toStatus(value?: string): string {
  return EMPLOYEE_STATUSES.find((status) => status === value) ?? '';
}

export function toSortKey(value?: string | null): SortKey | null {
  return SORT_KEYS.find((key) => key === value) ?? null;
}

export function toDirection(value?: string): SortDirection {
  return value === 'desc' ? 'desc' : 'asc';
}

export function toPage(value?: string | number): number {
  const page = Math.floor(Number(value));
  return page >= 1 ? page : 1;
}

export function toPageSize(value?: string | number): number {
  return PAGE_SIZES.find((size) => size === Number(value)) ?? PAGE_SIZES[0];
}
