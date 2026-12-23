import { TestBed } from '@angular/core/testing';
import { Auth } from './auth';

describe('Auth', () => {
  let auth: Auth;

  beforeEach(() => {
    sessionStorage.clear();
    auth = TestBed.inject(Auth);
  });

  it('ignores spaces around the username', () => {
    expect(auth.login(' admin ', 'admin123')).toBe(true);
    expect(auth.username()).toBe('admin');
  });

  it('rejects a wrong password', () => {
    expect(auth.login('admin', 'admin321')).toBe(false);
    expect(auth.isLoggedIn()).toBe(false);
  });

  it('notices a session that was removed by another page', () => {
    auth.login('admin', 'admin123');
    sessionStorage.clear();
    auth.refresh();
    expect(auth.isLoggedIn()).toBe(false);
  });
});
