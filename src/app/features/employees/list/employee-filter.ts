import { Component, input, output } from '@angular/core';
import { Icon } from '../../../shared/ui/icon';
import { SearchableSelect } from '../../../shared/ui/searchable-select/searchable-select';
import { EMPLOYEE_GROUPS, EMPLOYEE_STATUSES, GROUP_COLORS } from '../data/employee.model';

/** Kotak filter List. Nilainya dari URL, perubahannya dikirim ke halaman. */
@Component({
  selector: 'app-employee-filter',
  imports: [Icon, SearchableSelect],
  templateUrl: './employee-filter.html',
  styleUrl: './employee-filter.scss',
  host: { role: 'search', '[class.open]': 'open()' },
})
export class EmployeeFilter {
  readonly name = input('');
  readonly group = input('');
  readonly status = input('');
  /** Hanya berpengaruh di ponsel, tempat filter berada di panel lipat. */
  readonly open = input(false);

  readonly nameChange = output<string>();
  readonly groupChange = output<string>();
  readonly statusChange = output<string>();
  readonly cleared = output();

  protected readonly groups = EMPLOYEE_GROUPS;
  protected readonly groupColors = GROUP_COLORS;
  protected readonly statuses = EMPLOYEE_STATUSES;

  protected valueOf(event: Event): string {
    return (event.target as HTMLInputElement | HTMLSelectElement).value;
  }
}
