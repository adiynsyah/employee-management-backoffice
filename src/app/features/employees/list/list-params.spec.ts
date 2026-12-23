import {
  toDirection,
  toGroup,
  toPage,
  toPageSize,
  toSortKey,
  toStatus,
  toText,
} from './list-params';

describe('list-params', () => {
  it('keeps known values from the URL', () => {
    expect(toGroup('Sales')).toBe('Sales');
    expect(toStatus('Contract')).toBe('Contract');
    expect(toSortKey('basicSalary')).toBe('basicSalary');
    expect(toDirection('desc')).toBe('desc');
    expect(toPage('2')).toBe(2);
    expect(toPageSize('25')).toBe(25);
  });

  it('falls back to the defaults for unknown or missing values', () => {
    expect(toGroup('sales')).toBe('');
    expect(toStatus(undefined)).toBe('');
    expect(toSortKey('password')).toBeNull();
    expect(toDirection('up')).toBe('asc');
    expect(toPageSize('30')).toBe(10);
  });

  it('ignores a name that is written twice in the URL', () => {
    expect(toText('ayu')).toBe('ayu');
    expect(toText(['ayu', 'eka'])).toBe('');
    expect(toText(undefined)).toBe('');
  });

  it('turns invalid page numbers into page 1', () => {
    expect(toPage('abc')).toBe(1);
    expect(toPage('0')).toBe(1);
    expect(toPage('-3')).toBe(1);
    expect(toPage('2.7')).toBe(2);
  });
});
