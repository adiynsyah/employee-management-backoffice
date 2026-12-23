import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Auth } from './auth';

/** Halaman employee hanya bisa dibuka setelah login. */
export const authGuard: CanActivateFn = () =>
  inject(Auth).isLoggedIn() || inject(Router).parseUrl('/login');

/** Yang sudah login tidak perlu melihat halaman Login lagi. */
export const guestGuard: CanActivateFn = () =>
  !inject(Auth).isLoggedIn() || inject(Router).parseUrl('/employees');
