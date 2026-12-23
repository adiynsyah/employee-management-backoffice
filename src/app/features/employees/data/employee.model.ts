export interface Employee {
  username: string;
  firstName: string;
  lastName: string;
  email: string;
  birthDate: string; // ISO 8601
  basicSalary: number;
  status: EmployeeStatus;
  group: EmployeeGroup;
  description: string;
}

export const EMPLOYEE_STATUSES = ['Permanent', 'Contract', 'Probation', 'Inactive'] as const;
export type EmployeeStatus = (typeof EMPLOYEE_STATUSES)[number];

export const EMPLOYEE_GROUPS = [
  'Engineering',
  'Product',
  'Design',
  'Finance',
  'Human Resources',
  'Legal',
  'Marketing',
  'Operations',
  'Sales',
  'Customer Support',
] as const;
export type EmployeeGroup = (typeof EMPLOYEE_GROUPS)[number];
