import {
  filterEmployees,
  fullName,
  nextSort,
  paginate,
  queryEmployees,
  sortEmployees,
} from './employee-query';
import { createSeedEmployees } from './employee.seed';

describe('employee-query', () => {
  const employees = createSeedEmployees();
  const noFilter = { name: '', group: '', status: '' };

  it('creates 120 employees with unique usernames', () => {
    expect(employees).toHaveLength(120);
    expect(new Set(employees.map((employee) => employee.username)).size).toBe(120);
  });

  it('starts with the employee shown in the design', () => {
    expect(employees[0]).toMatchObject({
      firstName: 'Ayu',
      lastName: 'Pratama',
      group: 'Human Resources',
      status: 'Permanent',
      basicSalary: 16_625_000,
    });
  });

  it('returns everyone when all filters are empty', () => {
    expect(filterEmployees(employees, noFilter)).toHaveLength(120);
  });

  it('combines filters with AND', () => {
    const result = filterEmployees(employees, {
      name: 'ayu',
      group: 'Human Resources',
      status: 'Permanent',
    });
    expect(result.map((employee) => employee.username)).toEqual(['ayu.pratama']);
  });

  it('ignores case and surrounding spaces in the name search', () => {
    const result = filterEmployees(employees, { ...noFilter, name: '  AYU PRA ' });
    expect(result.map((employee) => employee.username)).toEqual(['ayu.pratama']);
  });

  it('sorts numbers by value and leaves the source untouched', () => {
    const salaries = sortEmployees(employees, 'basicSalary', 'asc').map((e) => e.basicSalary);
    expect(salaries).toEqual([...salaries].sort((a, b) => a - b));
    expect(employees[0].username).toBe('ayu.pratama');
  });

  it('reverses the order for descending sort', () => {
    const [highest] = sortEmployees(employees, 'basicSalary', 'desc');
    expect(highest.basicSalary).toBe(Math.max(...employees.map((e) => e.basicSalary)));
  });

  it('sorts names by first name, then last name', () => {
    const names = sortEmployees(employees, 'name', 'asc').map(fullName);
    expect(names.slice(0, 2)).toEqual(['Ayu Hidayat', 'Ayu Lestari']);
  });

  it('keeps the original order when no sort key is set', () => {
    expect(sortEmployees(employees, null, 'asc')).toEqual(employees);
  });

  it('returns the remaining items on the last page', () => {
    expect(paginate([1, 2, 3, 4, 5], 3, 2)).toEqual([5]);
  });

  it('filters, sorts, and pages in one step', () => {
    const query = {
      ...noFilter,
      group: 'Sales',
      sort: 'name',
      dir: 'asc',
      page: 2,
      size: 5,
    } as const;
    const result = queryEmployees(employees, query);
    const everyone = sortEmployees(filterEmployees(employees, query), 'name', 'asc');
    expect(result).toEqual({ rows: everyone.slice(5, 10), total: 12, page: 2, pageCount: 3 });
  });

  it('shows the last page when the page number is too large', () => {
    const query = { ...noFilter, sort: null, dir: 'asc', page: 999, size: 50 } as const;
    expect(queryEmployees(employees, query)).toMatchObject({ page: 3, pageCount: 3, total: 120 });
    expect(queryEmployees([], query)).toMatchObject({ page: 1, pageCount: 1, total: 0 });
  });

  it('cycles a column from ascending to descending to the original order', () => {
    const ascending = nextSort({ key: null, direction: 'asc' }, 'basicSalary');
    const descending = nextSort(ascending, 'basicSalary');
    expect(ascending).toEqual({ key: 'basicSalary', direction: 'asc' });
    expect(descending).toEqual({ key: 'basicSalary', direction: 'desc' });
    expect(nextSort(descending, 'basicSalary')).toEqual({ key: null, direction: 'asc' });
  });

  it('starts ascending when switching to another column', () => {
    expect(nextSort({ key: 'name', direction: 'desc' }, 'group')).toEqual({
      key: 'group',
      direction: 'asc',
    });
  });
});
