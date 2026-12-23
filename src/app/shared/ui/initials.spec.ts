import { initialsOf } from './initials';

describe('initialsOf', () => {
  it('takes the first letter of the first and last word', () => {
    expect(initialsOf('Ayu Dewi Pratama')).toBe('AP');
  });

  it('takes two letters from a single word', () => {
    expect(initialsOf('admin')).toBe('AD');
  });

  it('returns nothing for a blank name', () => {
    expect(initialsOf('   ')).toBe('');
  });
});
