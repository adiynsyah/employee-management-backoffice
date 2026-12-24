import { DatePipe, Location } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { Router } from '@angular/router';
import { RupiahPipe } from '../../../shared/pipes/rupiah-pipe';
import { Badge } from '../../../shared/ui/badge/badge';
import { Lanyard } from '../../../shared/ui/lanyard';
import { StatusTag } from '../../../shared/ui/status-tag';
import { fullName } from '../data/employee-query';
import { EmployeeStore } from '../data/employee-store';
import { GROUP_COLORS } from '../data/employee.model';

/** Format tanggal lahir, misalnya "17 Agustus 1995" dengan locale id-ID. */
const BIRTH_DATE_FORMAT = 'd MMMM y';
const UNKNOWN_COLOR = 'var(--color-muted)';

@Component({
  selector: 'app-employee-detail',
  imports: [Badge, DatePipe, Lanyard, RupiahPipe, StatusTag],
  templateUrl: './employee-detail.html',
  styleUrl: './employee-detail.scss',
})
export class EmployeeDetail {
  /** Diisi router dari segmen `:username` lewat `withComponentInputBinding()`. */
  readonly username = input.required<string>();

  private readonly store = inject(EmployeeStore);
  private readonly router = inject(Router);
  private readonly location = inject(Location);

  protected readonly birthDateFormat = BIRTH_DATE_FORMAT;
  protected readonly employee = computed(() => this.store.find(this.username()));
  protected readonly name = computed(() => {
    const employee = this.employee();
    return employee ? fullName(employee) : 'Not found';
  });
  protected readonly color = computed(() => {
    const employee = this.employee();
    return employee ? GROUP_COLORS[employee.group] : UNKNOWN_COLOR;
  });
  protected readonly label = computed(() => this.employee()?.group ?? 'Group');

  /**
   * Back browser mengembalikan filter, halaman, dan posisi scroll List.
   * Kalau Detail dibuka langsung atau di-refresh, tidak ada riwayat untuk kembali. Alamatnya
   * diganti, bukan ditambah, supaya Back dari List tidak membuka Detail ini lagi.
   */
  protected back(): void {
    if (this.router.lastSuccessfulNavigation()?.previousNavigation) {
      this.location.back();
      return;
    }
    void this.router.navigate(['/employees'], {
      queryParamsHandling: 'preserve',
      replaceUrl: true,
    });
  }
}
