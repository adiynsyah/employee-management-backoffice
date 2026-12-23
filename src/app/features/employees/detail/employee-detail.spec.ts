import { Location, registerLocaleData } from '@angular/common';
import localeId from '@angular/common/locales/id';
import { Component, LOCALE_ID } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { EmployeeStore } from '../data/employee-store';
import { EmployeeDetail } from './employee-detail';

registerLocaleData(localeId, 'id-ID');

@Component({ template: '' })
class ListStub {}

describe('EmployeeDetail', () => {
  let harness: RouterTestingHarness;

  beforeEach(async () => {
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [
        { provide: LOCALE_ID, useValue: 'id-ID' },
        provideRouter(
          [
            { path: 'employees', component: ListStub },
            { path: 'employees/:username', component: EmployeeDetail },
          ],
          withComponentInputBinding(),
        ),
      ],
    });
    harness = await RouterTestingHarness.create();
  });

  function firstEmployee() {
    return TestBed.inject(EmployeeStore).employees()[0];
  }

  function clickButton(): void {
    harness.routeNativeElement!.querySelector('button')!.click();
  }

  it('shows the employee read from the address', async () => {
    await harness.navigateByUrl('/employees/ayu.pratama');
    const text = harness.routeNativeElement!.textContent;
    expect(text).toContain('ayu.pratama@example.com');
    expect(text).toContain('17 Agustus 1995');
    expect(text).toContain('Rp. 16.625.000,00');
  });

  it('says so when the username does not exist', async () => {
    await harness.navigateByUrl('/employees/budi.santoso');
    expect(harness.routeNativeElement!.textContent).toContain(
      'No employee has the username budi.santoso.',
    );
  });

  it('goes back in history when the list was opened before', async () => {
    await harness.navigateByUrl('/employees?name=ayu&page=2');
    await harness.navigateByUrl(`/employees/${firstEmployee().username}?name=ayu&page=2`);
    const back = vi.spyOn(TestBed.inject(Location), 'back').mockImplementation(() => {});
    clickButton();
    expect(back).toHaveBeenCalled();
  });

  it('replaces the address with the same query after a refresh', async () => {
    await harness.navigateByUrl(`/employees/${firstEmployee().username}?name=ayu&page=2`);
    const replaceState = vi.spyOn(TestBed.inject(Location), 'replaceState');
    clickButton();
    await harness.fixture.whenStable();
    expect(TestBed.inject(Router).url).toBe('/employees?name=ayu&page=2');
    expect(replaceState).toHaveBeenCalled();
  });
});
