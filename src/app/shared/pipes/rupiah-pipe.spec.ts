import { registerLocaleData } from '@angular/common';
import localeId from '@angular/common/locales/id';
import { RupiahPipe } from './rupiah-pipe';

registerLocaleData(localeId, 'id-ID');

describe('RupiahPipe', () => {
  const pipe = new RupiahPipe();

  it('follows the format in the brief', () => {
    expect(pipe.transform(12_500_000)).toBe('Rp. 12.500.000,00');
  });

  it('keeps two decimals for small amounts', () => {
    expect(pipe.transform(750)).toBe('Rp. 750,00');
  });
});
