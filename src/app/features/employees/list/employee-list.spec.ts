import { registerLocaleData } from '@angular/common';
import localeId from '@angular/common/locales/id';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { EmployeeStore } from '../data/employee-store';
import { EmployeeList } from './employee-list';

registerLocaleData(localeId, 'id-ID');

describe('EmployeeList', () => {
  let harness: RouterTestingHarness;
  let page: HTMLElement;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [
        provideRouter(
          [{ path: 'employees', component: EmployeeList }],
          withComponentInputBinding(),
        ),
      ],
    });
  });

  async function open(url: string): Promise<void> {
    harness = await RouterTestingHarness.create(url);
    page = harness.routeNativeElement!;
  }

  function search(text: string): HTMLInputElement {
    const input = page.querySelector<HTMLInputElement>('#filter-name')!;
    input.value = text;
    input.dispatchEvent(new Event('input'));
    harness.detectChanges();
    return input;
  }

  it('filters while typing, before the URL has caught up', async () => {
    await open('/employees?group=Marketing&page=2');
    const router = TestBed.inject(Router);

    const input = search('eka hidayat');
    expect(router.url).toBe('/employees?group=Marketing&page=2');
    expect(input.value).toBe('eka hidayat');
    expect(page.querySelectorAll('tbody tr')).toHaveLength(1);

    await harness.fixture.whenStable();
    expect(router.url).toBe('/employees?group=Marketing&name=eka%20hidayat');
    expect(input.value).toBe('eka hidayat');

    await harness.navigateByUrl('/employees');
    expect(input.value).toBe('');
  });

  it('keeps both changes when one follows the other quickly', async () => {
    await open('/employees?page=3');
    search('eka');
    page.querySelector<HTMLButtonElement>('th.salary button')!.click();

    await harness.fixture.whenStable();
    expect(TestBed.inject(Router).url).toBe('/employees?name=eka&sort=basicSalary');
  });

  it('goes back to the first page when the sort changes', async () => {
    await open('/employees?page=3');
    page.querySelector<HTMLButtonElement>('th.salary button')!.click();

    await harness.fixture.whenStable();
    expect(TestBed.inject(Router).url).toBe('/employees?sort=basicSalary');
  });

  it('highlights a new employee only until the list changes', async () => {
    const store = TestBed.inject(EmployeeStore);
    store.add({ ...store.employees()[0], username: 'raka.mahendra' });
    await open('/employees');
    expect(page.querySelectorAll('tr.new')).toHaveLength(1);

    search('a');
    await harness.fixture.whenStable();
    expect(page.querySelectorAll('tr.new')).toHaveLength(0);
  });
});
