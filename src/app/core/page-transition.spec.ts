import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, withViewTransitions } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { preparePageTransition } from './page-transition';

@Component({ template: '' })
class PageStub {}

describe('preparePageTransition', () => {
  const skipTransition = vi.fn();

  beforeEach(() => {
    // jsdom belum punya View Transitions, jadi diganti versi yang langsung selesai.
    document.startViewTransition = ((update: () => Promise<void>) => {
      const done = Promise.resolve().then(update);
      return { ready: done, finished: done, updateCallbackDone: done, skipTransition };
    }) as unknown as typeof document.startViewTransition;
  });

  afterEach(() => {
    Reflect.deleteProperty(document, 'startViewTransition');
    delete document.documentElement.dataset['transition'];
  });

  it('tells the stylesheet which kind of navigation is happening', async () => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter(
          ['login', 'employees', 'employees/new'].map((path) => ({ path, component: PageStub })),
          withViewTransitions({ onViewTransitionCreated: preparePageTransition }),
        ),
      ],
    });
    const harness = await RouterTestingHarness.create('/login');
    const visit = async (url: string) => {
      await harness.navigateByUrl(url);
      return document.documentElement.dataset['transition'];
    };

    expect(await visit('/employees')).toBe('log-in');
    await visit('/employees?name=ayu');
    await vi.waitFor(() => expect(skipTransition).toHaveBeenCalledOnce());
    expect(await visit('/employees/new')).toBe('page');
    expect(await visit('/login')).toBe('log-out');
  });
});
