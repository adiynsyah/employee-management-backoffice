import { nameFromUsername } from './name-from-username';

describe('nameFromUsername', () => {
  it('turns separators into spaces and capitalises each word', () => {
    expect(nameFromUsername('ayu.pratama')).toBe('Ayu Pratama');
    expect(nameFromUsername('eka_hidayat-putra')).toBe('Eka Hidayat Putra');
  });

  it('ignores leading and repeated separators', () => {
    expect(nameFromUsername('..admin')).toBe('Admin');
  });

  it('returns nothing for an empty username', () => {
    expect(nameFromUsername('')).toBe('');
  });
});
