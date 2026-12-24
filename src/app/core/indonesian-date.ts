import { Provider, Service } from '@angular/core';
import {
  DateAdapter,
  MAT_NATIVE_DATE_FORMATS,
  NativeDateAdapter,
  provideNativeDateAdapter,
} from '@angular/material/core';

const MONDAY = 1;

/** NativeDateAdapter membaca 1/12/2026 sebagai 12 Januari. Di sini dibaca hari/bulan/tahun. */
@Service()
export class IndonesianDateAdapter extends NativeDateAdapter {
  override parse(value: unknown): Date | null {
    const text = String(value ?? '').trim();
    if (!text) return null;
    const match = text.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
    if (!match) return this.invalid();

    const [day, month, year] = match.slice(1).map(Number);
    const date = new Date(year, month - 1, day);
    // Date menggeser 31/02 ke Maret dan tahun 0050 ke 1950, jadi hasilnya dicocokkan lagi.
    const isSame = date.getMonth() === month - 1 && date.getFullYear() === year;
    return isSame ? date : this.invalid();
  }

  override getFirstDayOfWeek(): number {
    return MONDAY;
  }

  /** Satu huruf membuat Senin, Selasa, dan Sabtu sama-sama "S", jadi kalender memakai Sen, Sel, Sab. */
  override getDayOfWeekNames(style: 'long' | 'short' | 'narrow'): string[] {
    return super.getDayOfWeekNames(style === 'narrow' ? 'short' : style);
  }
}

/** Input tanggal memakai format dd/mm/yyyy, misalnya 17/08/1995. */
export function provideIndonesianDates(): Provider[] {
  const formats = {
    ...MAT_NATIVE_DATE_FORMATS,
    display: {
      ...MAT_NATIVE_DATE_FORMATS.display,
      dateInput: { day: '2-digit', month: '2-digit', year: 'numeric' },
    },
  };
  return [
    provideNativeDateAdapter(formats),
    { provide: DateAdapter, useClass: IndonesianDateAdapter },
  ];
}
