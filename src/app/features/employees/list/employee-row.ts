import { Component, computed, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RupiahPipe } from '../../../shared/pipes/rupiah-pipe';
import { Badge } from '../../../shared/ui/badge/badge';
import { StatusTag } from '../../../shared/ui/status-tag';
import { fullName } from '../data/employee-query';
import { Employee, GROUP_COLORS } from '../data/employee.model';
import { EmployeeAction, EmployeeActions } from './employee-actions';

/** Satu baris tabel. Dipasang di `<tr>` supaya struktur tabel tetap utuh. */
@Component({
  selector: 'tr[app-employee-row]',
  imports: [Badge, EmployeeActions, RouterLink, RupiahPipe, StatusTag],
  template: `
    <th scope="row">
      <div class="person">
        <app-badge
          size="mini"
          aria-hidden="true"
          [name]="name()"
          [color]="color()"
          [style.view-transition-name]="expands() ? 'badge' : null"
        />
        <a
          class="name"
          [routerLink]="['/employees', employee().username]"
          queryParamsHandling="preserve"
          (click)="opened.emit()"
          >{{ name() }}</a
        >
      </div>
    </th>
    <td class="email">{{ employee().email }}</td>
    <td>{{ employee().group }}</td>
    <td><app-status-tag [status]="employee().status" /></td>
    <td class="number">{{ employee().basicSalary | rupiah }}</td>
    <td><app-employee-actions [name]="name()" (action)="action.emit($event)" /></td>
  `,
  styleUrl: './employee-row.scss',
  host: { '[class.new]': 'highlighted()' },
})
export class EmployeeRow {
  readonly employee = input.required<Employee>();
  /** Kartu mini baris ini membesar menjadi kartu Detail. Hanya satu baris yang boleh. */
  readonly expands = input(false);
  /** Baris employee yang baru disimpan, disorot sebentar. */
  readonly highlighted = input(false);
  readonly opened = output();
  readonly action = output<EmployeeAction>();

  protected readonly name = computed(() => fullName(this.employee()));
  protected readonly color = computed(() => GROUP_COLORS[this.employee().group]);
}
