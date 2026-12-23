import { TestBed } from '@angular/core/testing';
import { Toaster } from './toaster';

describe('Toaster', () => {
  let toaster: Toaster;

  beforeEach(() => {
    vi.useFakeTimers();
    toaster = TestBed.inject(Toaster);
  });

  afterEach(() => vi.useRealTimers());

  it('hides the toast after 4 seconds', () => {
    toaster.show('edit', 'Edit Ayu Pratama');
    vi.advanceTimersByTime(3999);
    expect(toaster.current()).toEqual({ kind: 'edit', message: 'Edit Ayu Pratama' });
    vi.advanceTimersByTime(1);
    expect(toaster.current()).toBeNull();
  });

  it('gives a new toast its own 4 seconds', () => {
    toaster.show('edit', 'Edit Ayu Pratama');
    vi.advanceTimersByTime(3000);
    toaster.show('delete', 'Delete Eka Hidayat');
    vi.advanceTimersByTime(3000);
    expect(toaster.current()?.message).toBe('Delete Eka Hidayat');
  });

  it('can be dismissed early', () => {
    toaster.show('delete', 'Delete Eka Hidayat');
    toaster.dismiss();
    expect(toaster.current()).toBeNull();
  });
});
