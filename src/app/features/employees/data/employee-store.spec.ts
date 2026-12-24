import { TestBed } from '@angular/core/testing';
import { EmployeeStore } from './employee-store';
import { Employee } from './employee.model';

describe('EmployeeStore', () => {
  const raka: Employee = {
    username: 'raka.mahendra',
    firstName: 'Raka',
    lastName: 'Mahendra',
    email: 'raka.mahendra@example.com',
    birthDate: '1995-12-01T00:00:00.000Z',
    basicSalary: 9_000_000,
    status: 'Contract',
    group: 'Marketing',
    description: 'Runs the regional campaigns.',
  };

  beforeEach(() => localStorage.clear());

  it('starts with the seed when nothing is saved', () => {
    expect(TestBed.inject(EmployeeStore).employees()).toHaveLength(120);
  });

  it('puts a new employee first and remembers it as the last added', () => {
    const store = TestBed.inject(EmployeeStore);
    store.add(raka);
    expect(store.employees()[0]).toEqual(raka);
    expect(store.lastAdded()).toBe('raka.mahendra');
  });

  it('hands out the last added employee only once', () => {
    const store = TestBed.inject(EmployeeStore);
    store.add(raka);
    expect(store.takeLastAdded()).toBe('raka.mahendra');
    expect(store.takeLastAdded()).toBeNull();
  });

  it('keeps a new employee after the page is reloaded', () => {
    TestBed.inject(EmployeeStore).add(raka);
    TestBed.tick();

    TestBed.resetTestingModule();
    const reloadedStore = TestBed.inject(EmployeeStore);
    expect(reloadedStore.employees()).toHaveLength(121);
    expect(reloadedStore.find('raka.mahendra')).toEqual(raka);
  });
});
