import { email, maxDate, min, pattern, required, schema } from '@angular/forms/signals';
import { Employee, EmployeeGroup, EmployeeStatus } from '../data/employee.model';

/** Urutannya sama dengan urutan field di layar. */
export interface EmployeeFormModel {
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  birthDate: Date | null;
  group: string;
  status: string;
  basicSalary: number | null;
  description: string;
}

export const EMPTY_EMPLOYEE: EmployeeFormModel = {
  username: '',
  email: '',
  firstName: '',
  lastName: '',
  birthDate: null,
  group: '',
  status: '',
  basicSalary: null,
  description: '',
};

/** required() menerima teks yang isinya hanya spasi, jadi field teks juga dicek dengan pola ini. */
const HAS_TEXT = /\S/;
/** email() menerima "raka@example", jadi domain wajib diakhiri titik dan minimal dua huruf. */
const HAS_DOMAIN = /\.[a-z]{2,}$/i;
const EMAIL_FORMAT_MESSAGE = 'Use the format name@company.com.';
/** Alamat /employees/new sudah dipakai halaman Add, jadi employee bernama "new" tidak bisa dibuka. */
const RESERVED_USERNAMES = ['new'];

export const employeeSchema = schema<EmployeeFormModel>((path) => {
  requiredText(path.username, 'Enter a username.');
  requiredText(path.firstName, 'Enter a first name.');
  requiredText(path.lastName, 'Enter a last name.');
  requiredText(path.description, 'Enter a description.');

  required(path.email, { message: 'Enter an email address.' });
  email(path.email, { message: EMAIL_FORMAT_MESSAGE });
  pattern(path.email, HAS_DOMAIN, { message: EMAIL_FORMAT_MESSAGE });

  required(path.birthDate, { message: 'Pick a birth date.' });
  maxDate(path.birthDate, () => new Date(), { message: 'Birth date cannot be after today.' });

  required(path.group, { message: 'Choose a group.' });
  required(path.status, { message: 'Choose a status.' });

  required(path.basicSalary, { message: 'Enter a basic salary.' });
  min(path.basicSalary, 1, { message: 'Basic salary must be more than 0.' });
});

function requiredText(path: Parameters<typeof pattern>[0], message: string): void {
  required(path, { message });
  pattern(path, HAS_TEXT, { message });
}

/** Huruf besar dan kecil dianggap sama, supaya tidak ada dua username yang terlihat kembar. */
export function isUsernameTaken(username: string, employees: Employee[]): boolean {
  const wanted = username.trim().toLowerCase();
  return (
    RESERVED_USERNAMES.includes(wanted) ||
    employees.some((employee) => employee.username.toLowerCase() === wanted)
  );
}

/** Hanya dipanggil setelah form valid, jadi field yang bisa null sudah pasti terisi. */
export function toEmployee(model: EmployeeFormModel): Employee {
  return {
    ...model,
    username: model.username.trim(),
    email: model.email.trim(),
    firstName: model.firstName.trim(),
    lastName: model.lastName.trim(),
    description: model.description.trim(),
    birthDate: model.birthDate!.toISOString(),
    basicSalary: model.basicSalary!,
    group: model.group as EmployeeGroup,
    status: model.status as EmployeeStatus,
  };
}
