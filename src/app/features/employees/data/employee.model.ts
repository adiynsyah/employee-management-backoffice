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

/** Warna strip kartu ID tiap group. Semuanya cukup gelap untuk teks putih. */
export const GROUP_COLORS: Record<EmployeeGroup, string> = {
  Engineering: '#00788A',
  Product: '#55701A',
  Design: '#2468B4',
  Finance: '#5A3E9B',
  'Human Resources': '#7D2E7A',
  Legal: '#4A5560',
  Marketing: '#A14B00',
  Operations: '#5A2E1A',
  Sales: '#7A5A00',
  'Customer Support': '#C04A78',
};
