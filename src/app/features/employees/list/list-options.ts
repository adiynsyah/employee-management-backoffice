import { SortKey } from '../data/employee-query';

export interface Column {
  key: SortKey;
  label: string;
  /** Mengatur lebar, perataan, dan kolom yang disembunyikan di tablet. */
  className: string;
}

export const COLUMNS: readonly Column[] = [
  { key: 'name', label: 'Name', className: 'name' },
  { key: 'email', label: 'Email', className: 'email' },
  { key: 'group', label: 'Group', className: 'group' },
  { key: 'status', label: 'Status', className: 'status' },
  { key: 'basicSalary', label: 'Basic salary', className: 'salary number' },
];

/**
 * Pilihan "Sort by" di ponsel, tempat header tabel tidak tampil. Nilainya "kolom-arah".
 * Semua kolom ada di sini, supaya pilihannya selalu cocok dengan sort yang dipilih di tabel.
 */
export const SORT_OPTIONS = [
  { value: '', label: 'Default order' },
  { value: 'name-asc', label: 'Name, A to Z' },
  { value: 'name-desc', label: 'Name, Z to A' },
  { value: 'basicSalary-desc', label: 'Highest salary' },
  { value: 'basicSalary-asc', label: 'Lowest salary' },
  { value: 'group-asc', label: 'Group, A to Z' },
  { value: 'group-desc', label: 'Group, Z to A' },
  { value: 'status-asc', label: 'Status, A to Z' },
  { value: 'status-desc', label: 'Status, Z to A' },
  { value: 'email-asc', label: 'Email, A to Z' },
  { value: 'email-desc', label: 'Email, Z to A' },
] as const;
