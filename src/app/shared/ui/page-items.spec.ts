import { pageItems } from './page-items';

describe('pageItems', () => {
  it('shows the first pages and the last page on page 1', () => {
    expect(pageItems(1, 12)).toEqual([1, 2, 'gap', 12]);
  });

  it('shows the neighbours of the current page in the middle', () => {
    expect(pageItems(6, 12)).toEqual([1, 'gap', 5, 6, 7, 'gap', 12]);
  });

  it('writes a single skipped page as a number', () => {
    expect(pageItems(4, 12)).toEqual([1, 2, 3, 4, 5, 'gap', 12]);
  });

  it('shows the pages before the last page on the last page', () => {
    expect(pageItems(12, 12)).toEqual([1, 'gap', 11, 12]);
  });

  it('shows one page when everything fits', () => {
    expect(pageItems(1, 1)).toEqual([1]);
  });
});
