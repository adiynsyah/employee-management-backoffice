import { TestBed } from '@angular/core/testing';
import { DateAdapter } from '@angular/material/core';
import { provideIndonesianDates } from './indonesian-date';

describe('IndonesianDateAdapter', () => {
  let adapter: DateAdapter<Date>;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideIndonesianDates()] });
    adapter = TestBed.inject<DateAdapter<Date>>(DateAdapter);
  });

  it('reads the day before the month', () => {
    expect(adapter.parse('1/12/1995', null)).toEqual(new Date(1995, 11, 1));
    expect(adapter.parse(' 17/08/1995 ', null)).toEqual(new Date(1995, 7, 17));
  });

  it('treats an empty input as no date', () => {
    expect(adapter.parse('', null)).toBeNull();
  });

  it.each(['31/02/1995', '29/02/2001', '01/01/0050', '17/8/95', '1995-08-17', 'abc'])(
    'rejects %s',
    (text) => {
      expect(adapter.isValid(adapter.parse(text, null)!)).toBe(false);
    },
  );
});
