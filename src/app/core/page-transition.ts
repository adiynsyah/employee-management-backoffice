import { DOCUMENT, inject } from '@angular/core';
import { isActive, Router, ViewTransitionInfo } from '@angular/router';

/** Menandai jenis perpindahan di `<html>`. _motion.scss membacanya untuk memilih gerakan. */
export function preparePageTransition({ transition }: ViewTransitionInfo): void {
  const router = inject(Router);
  const root = inject(DOCUMENT).documentElement;
  const targetUrl = router.currentNavigation()!.finalUrl!;
  const isSamePage = isActive(targetUrl, router, {
    paths: 'exact',
    queryParams: 'ignored',
    fragment: 'ignored',
    matrixParams: 'ignored',
  });

  if (isSamePage()) {
    // Search, sort, dan paging. Dilewati setelah siap, karena transisi yang dilewati lebih awal
    // dicatat Angular sebagai error di console.
    transition.ready.then(
      () => transition.skipTransition(),
      () => null,
    );
  } else if (router.url.startsWith('/login')) {
    root.dataset['transition'] = 'log-in';
  } else if (router.serializeUrl(targetUrl).startsWith('/login')) {
    root.dataset['transition'] = 'log-out';
  } else {
    root.dataset['transition'] = 'page';
  }
}
