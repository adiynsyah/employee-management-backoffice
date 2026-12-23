import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { Auth } from './auth';
import { authGuard, guestGuard } from './auth-guard';

describe('auth guards', () => {
  let router: Router;

  beforeEach(() => {
    sessionStorage.clear();
    TestBed.configureTestingModule({
      providers: [
        provideRouter([
          { path: 'login', canActivate: [guestGuard], children: [] },
          { path: 'employees', canActivate: [authGuard], children: [] },
        ]),
      ],
    });
    router = TestBed.inject(Router);
  });

  it('sends visitors to the login page', async () => {
    await router.navigateByUrl('/employees');
    expect(router.url).toBe('/login');
  });

  it('skips the login page after logging in', async () => {
    TestBed.inject(Auth).login('admin', 'admin123');
    await router.navigateByUrl('/login');
    expect(router.url).toBe('/employees');
  });
});
