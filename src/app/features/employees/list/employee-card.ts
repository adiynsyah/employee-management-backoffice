import { Component, computed, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RupiahPipe } from '../../../shared/pipes/rupiah-pipe';
import { Badge } from '../../../shared/ui/badge';
import { StatusTag } from '../../../shared/ui/status-tag';
import { fullName } from '../data/employee-query';
import { Employee, GROUP_COLORS } from '../data/employee.model';
import { EmployeeAction, EmployeeActions } from './employee-actions';

/** Pengganti baris tabel di ponsel. */
@Component({
  selector: 'li[app-employee-card]',
  imports: [Badge, EmployeeActions, RouterLink, RupiahPipe, StatusTag],
  template: `
    <div class="top">
      <a
        class="person"
        [routerLink]="['/employees', employee().username]"
        queryParamsHandling="preserve"
        (click)="opened.emit()"
      >
        <app-badge size="mini" aria-hidden="true" [name]="name()" [color]="color()" />
        <span class="text">
          <span class="name">{{ name() }}</span>
          <span class="group">{{ employee().group }}</span>
        </span>
      </a>
      <app-status-tag [status]="employee().status" />
    </div>
    <div class="bottom">
      <span class="salary">{{ employee().basicSalary | rupiah }}</span>
      <app-employee-actions [name]="name()" (action)="action.emit($event)" />
    </div>
  `,
  styleUrl: './employee-card.scss',
})
export class EmployeeCard {
  readonly employee = input.required<Employee>();
  readonly opened = output();
  readonly action = output<EmployeeAction>();

  protected readonly name = computed(() => fullName(this.employee()));
  protected readonly color = computed(() => GROUP_COLORS[this.employee().group]);
}
