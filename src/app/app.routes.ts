import { Routes } from '@angular/router';
import { authGuard, guestGuard } from './core/auth/auth-guard';

export const routes: Routes = [
  {
    path: 'login',
    title: 'Login | Employee Backoffice',
    canActivate: [guestGuard],
    loadComponent: () => import('./features/login/login').then((m) => m.Login),
  },
  {
    path: 'employees',
    canActivate: [authGuard],
    loadComponent: () => import('./core/layout/shell').then((m) => m.Shell),
    children: [
      {
        path: '',
        title: 'Employees | Employee Backoffice',
        loadComponent: () =>
          import('./features/employees/list/employee-list').then((m) => m.EmployeeList),
      },
      {
        path: 'new',
        title: 'Add employee | Employee Backoffice',
        loadComponent: () =>
          import('./features/employees/add/employee-add').then((m) => m.EmployeeAdd),
      },
      {
        path: ':username',
        title: 'Employee detail | Employee Backoffice',
        loadComponent: () =>
          import('./features/employees/detail/employee-detail').then((m) => m.EmployeeDetail),
      },
    ],
  },
  { path: '**', redirectTo: 'employees' },
];
