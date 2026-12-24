import { effect, Service, signal } from '@angular/core';
import { Employee } from './employee.model';
import { createSeedEmployees } from './employee.seed';

/** Diberi awalan karena semua aplikasi di localhost:4200 berbagi localStorage yang sama. */
const STORAGE_KEY = 'employee-backoffice.employees';

@Service()
export class EmployeeStore {
  private readonly items = signal(loadEmployees());
  readonly employees = this.items.asReadonly();

  /** Employee yang terakhir dibuka. Hanya barisnya yang ikut membesar ke halaman Detail. */
  readonly lastOpened = signal<string | null>(null);

  /** Employee yang baru disimpan. Barisnya disorot sebentar di List. */
  readonly lastAdded = signal<string | null>(null);

  /** Panel Filters di ponsel. Disimpan di sini supaya tetap terbuka setelah kembali dari Detail. */
  readonly filtersOpen = signal(false);

  constructor() {
    // effect() karena menyimpan ke localStorage adalah efek samping, bukan nilai turunan.
    effect(() => localStorage.setItem(STORAGE_KEY, JSON.stringify(this.items())));
  }

  find(username: string): Employee | undefined {
    return this.items().find((employee) => employee.username === username);
  }

  add(employee: Employee): void {
    this.items.update((items) => [employee, ...items]);
    this.lastAdded.set(employee.username);
  }

  /** Dibaca sekali saja, supaya baris baru tidak disorot lagi setelah kembali dari Detail. */
  takeLastAdded(): string | null {
    const username = this.lastAdded();
    this.lastAdded.set(null);
    return username;
  }
}

function loadEmployees(): Employee[] {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) return createSeedEmployees();
  const parsed: Employee[] = JSON.parse(saved);
  return parsed;
}
