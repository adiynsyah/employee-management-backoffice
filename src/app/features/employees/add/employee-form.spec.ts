import { Injector, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { form } from '@angular/forms/signals';
import { createSeedEmployees } from '../data/employee.seed';
import { EMPTY_EMPLOYEE, employeeSchema, isUsernameTaken, toEmployee } from './employee-form';

const ONE_DAY = 24 * 60 * 60 * 1000;

describe('employeeSchema', () => {
  const createForm = () =>
    form(signal({ ...EMPTY_EMPLOYEE }), employeeSchema, { injector: TestBed.inject(Injector) });

  it('requires all nine fields', () => {
    const employeeForm = createForm();
    const fields = Object.keys(EMPTY_EMPLOYEE) as (keyof typeof EMPTY_EMPLOYEE)[];
    expect(fields).toHaveLength(9);
    expect(fields.every((name) => !employeeForm[name]().valid())).toBe(true);
  });

  it('rejects text that only contains spaces', () => {
    const employeeForm = createForm();
    employeeForm.username().value.set('   ');
    expect(employeeForm.username().valid()).toBe(false);
  });

  it('requires a complete email address', () => {
    const employeeForm = createForm();
    employeeForm.email().value.set('raka@example');
    expect(employeeForm.email().valid()).toBe(false);
    employeeForm.email().value.set('raka@example.com');
    expect(employeeForm.email().valid()).toBe(true);
  });

  it('accepts today but not tomorrow as a birth date', () => {
    const employeeForm = createForm();
    employeeForm.birthDate().value.set(new Date());
    expect(employeeForm.birthDate().valid()).toBe(true);
    employeeForm.birthDate().value.set(new Date(Date.now() + ONE_DAY));
    expect(employeeForm.birthDate().valid()).toBe(false);
  });

  it('rejects a salary of zero', () => {
    const employeeForm = createForm();
    employeeForm.basicSalary().value.set(0);
    expect(employeeForm.basicSalary().valid()).toBe(false);
  });
});

describe('isUsernameTaken', () => {
  const employees = createSeedEmployees();

  it('ignores case and surrounding spaces', () => {
    expect(isUsernameTaken(' Ayu.Pratama ', employees)).toBe(true);
    expect(isUsernameTaken('raka.mahendra', employees)).toBe(false);
  });

  it('reserves the address of the Add page', () => {
    expect(isUsernameTaken('new', employees)).toBe(true);
  });
});

describe('toEmployee', () => {
  it('trims text and stores the birth date as text', () => {
    const birthDate = new Date(1995, 11, 1);
    const employee = toEmployee({
      username: ' raka.mahendra ',
      email: 'raka.mahendra@example.com ',
      firstName: ' Raka ',
      lastName: ' Mahendra ',
      birthDate,
      group: 'Marketing',
      status: 'Contract',
      basicSalary: 9_000_000,
      description: ' Runs the regional campaigns. ',
    });
    expect(employee).toEqual({
      username: 'raka.mahendra',
      email: 'raka.mahendra@example.com',
      firstName: 'Raka',
      lastName: 'Mahendra',
      birthDate: birthDate.toISOString(),
      group: 'Marketing',
      status: 'Contract',
      basicSalary: 9_000_000,
      description: 'Runs the regional campaigns.',
    });
  });
});
