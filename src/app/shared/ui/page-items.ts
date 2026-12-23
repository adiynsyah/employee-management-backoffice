export type PageItem = number | 'gap';

/**
 * Nomor halaman yang ditampilkan: halaman pertama, terakhir, dan tetangga halaman aktif.
 * Celah satu halaman tetap ditulis angkanya, karena "…" tidak lebih pendek dari satu angka.
 */
export function pageItems(current: number, count: number): PageItem[] {
  const pages = [...new Set([1, current - 1, current, current + 1, count])]
    .filter((page) => page >= 1 && page <= count)
    .sort((a, b) => a - b);

  return pages.flatMap((page, index): PageItem[] => {
    const skipped = index === 0 ? 0 : page - pages[index - 1] - 1;
    if (skipped === 0) return [page];
    return [skipped === 1 ? page - 1 : 'gap', page];
  });
}
