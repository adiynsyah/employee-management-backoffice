import { TestBed } from '@angular/core/testing';
import { SearchableSelect } from './searchable-select';

describe('SearchableSelect', () => {
  function create() {
    const fixture = TestBed.createComponent(SearchableSelect);
    fixture.componentRef.setInput('options', ['Finance', 'Marketing']);
    fixture.componentRef.setInput('inputId', 'group');
    fixture.detectChanges();
    const trigger: HTMLButtonElement = fixture.nativeElement.querySelector('#group');
    return { select: fixture.componentInstance, trigger };
  }

  it('counts as touched when it is skipped', () => {
    const { select, trigger } = create();
    trigger.dispatchEvent(new Event('blur'));
    expect(select.touched()).toBe(true);
  });

  it('is not touched yet when focus moves into its panel', () => {
    const { select, trigger } = create();
    trigger.click();
    trigger.dispatchEvent(new Event('blur'));
    expect(select.touched()).toBe(false);
  });
});
