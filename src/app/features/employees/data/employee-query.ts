import { Employee } from './employee.model';

export const SORT_KEYS = ['name', 'email', 'group', 'status', 'basicSalary'] as const;
export type SortKey = (typeof SORT_KEYS)[number];
export type SortDirection = 'asc' | 'desc';

export interface EmployeeFilter {
  name: string;
  group: string;
  status: string;
}

export function fullName(employee: Employee): string {
  return `${employee.firstName} ${employee.lastName}`;
}

/** Aturan AND: filter yang kosong dilewati, sisanya harus cocok semua. */
export function filterEmployees(employees: Employee[], filter: EmployeeFilter): Employee[] {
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

export function paginate<T>(items: T[], page: number, size: number): T[] {
  return items.slice((page - 1) * size, page * size);
}

function sortValue(employee: Employee, key: SortKey): string | number {
  return key === 'name' ? fullName(employee) : employee[key];
}

function compare(a: string | number, b: string | number): number {
  return typeof a === 'number' && typeof b === 'number'
    ? a - b
    : String(a).localeCompare(String(b), 'id');
}
