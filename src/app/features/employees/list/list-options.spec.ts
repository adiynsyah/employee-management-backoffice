import { SORT_KEYS } from '../data/employee-query';
import { SORT_OPTIONS } from './list-options';

describe('SORT_OPTIONS', () => {
  it('has an option for every sort that the table can produce', () => {
    const values = SORT_OPTIONS.map((option) => option.value);
    const sorts = SORT_KEYS.flatMap((key) => [`${key}-asc`, `${key}-desc`]);
    expect([...values].sort()).toEqual(['', ...sorts].sort());
  });
});
