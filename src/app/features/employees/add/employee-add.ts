import { Component, computed, inject, signal } from '@angular/core';
import { apply, form, FormField, FormRoot, validate } from '@angular/forms/signals';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { Router, RouterLink } from '@angular/router';
import { provideIndonesianDates } from '../../../core/indonesian-date';
import { Badge } from '../../../shared/ui/badge/badge';
import { Field, FieldState } from '../../../shared/ui/field';
import { Icon } from '../../../shared/ui/icon';
import { Lanyard } from '../../../shared/ui/lanyard';
import { SalaryInput } from '../../../shared/ui/salary-input/salary-input';
import { SearchableSelect } from '../../../shared/ui/searchable-select/searchable-select';
import { Toaster } from '../../../shared/ui/toaster/toaster';
import { EmployeeStore } from '../data/employee-store';
import { EMPLOYEE_GROUPS, EMPLOYEE_STATUSES, GROUP_COLORS } from '../data/employee.model';
import { EMPTY_EMPLOYEE, employeeSchema, isUsernameTaken, toEmployee } from './employee-form';

const NO_GROUP_COLOR = 'var(--color-muted)';

@Component({
  selector: 'app-employee-add',
  imports: [
    Badge,
    Field,
    FieldState,
    FormField,
    FormRoot,
    Icon,
    Lanyard,
    MatDatepickerModule,
    RouterLink,
    SalaryInput,
    SearchableSelect,
  ],
  providers: [provideIndonesianDates()],
  templateUrl: './employee-add.html',
  styleUrl: './employee-add.scss',
})
export class EmployeeAdd {
  private readonly store = inject(EmployeeStore);
  private readonly toaster = inject(Toaster);
  private readonly router = inject(Router);

  protected readonly groups = EMPLOYEE_GROUPS;
  protected readonly groupColors = GROUP_COLORS;
  protected readonly statuses = EMPLOYEE_STATUSES;
  /** Batas kalender. Tanggal setelah hari ini tidak bisa dipilih. */
  protected readonly today = new Date();

  private readonly model = signal(EMPTY_EMPLOYEE);

  /**
   * Pengecekan username butuh data store, jadi dipasang di sini.
   * Schema di employee-form.ts tetap murni dan bisa dites tanpa store.
   */
  protected readonly employeeForm = form(
    this.model,
    (path) => {
      apply(path, employeeSchema);
      validate(path.username, ({ value, state }) => {
        // Selama Save berjalan, username ini baru saja masuk ke store, jadi tidak dicek lagi.
        if (state.submitting()) return null;
        return isUsernameTaken(value(), this.store.employees())
          ? { kind: 'taken', message: 'This username is already taken.' }
          : null;
      });
    },
    {
      submission: {
        action: async () => {
          this.store.add(toEmployee(this.model()));
          this.toaster.show('saved', 'Employee saved');
          // Tanpa filter, supaya employee baru pasti terlihat di baris pertama.
          await this.router.navigate(['/employees']);
        },
        onInvalid: (field) => field().errorSummary().at(0)?.fieldTree().focusBoundControl(),
      },
    },
  );

  protected readonly previewName = computed(() => {
    const { firstName, lastName } = this.model();
    return [firstName.trim(), lastName.trim()].filter(Boolean).join(' ');
  });
  protected readonly previewUsername = computed(() => this.model().username.trim());
  private readonly previewGroup = computed(() =>
    EMPLOYEE_GROUPS.find((group) => group === this.model().group),
  );
  protected readonly previewColor = computed(() => {
    const group = this.previewGroup();
    return group ? GROUP_COLORS[group] : NO_GROUP_COLOR;
  });
  protected readonly previewLabel = computed(() => this.previewGroup() ?? 'Group');
}
