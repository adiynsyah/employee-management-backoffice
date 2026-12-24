import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SalaryInput } from './salary-input';

describe('SalaryInput', () => {
  let fixture: ComponentFixture<SalaryInput>;
  let box: HTMLInputElement;

  beforeEach(async () => {
    fixture = TestBed.createComponent(SalaryInput);
    fixture.componentRef.setInput('inputId', 'basicSalary');
    await fixture.whenStable();
    box = fixture.nativeElement.querySelector('input');
  });

  function enter(text: string, inputType: string, caret = text.length): void {
    box.value = text;
    box.setSelectionRange(caret, caret);
    box.dispatchEvent(new InputEvent('input', { inputType }));
  }

  it('adds thousands separators and keeps the value a number', () => {
    enter('12500000', 'insertText');
    expect(box.value).toBe('12.500.000');
    expect(fixture.componentInstance.value()).toBe(12_500_000);
  });

  it('keeps the caret behind the digit that was typed', () => {
    enter('129.500.000', 'insertText', 3);
    expect(box.selectionStart).toBe(3);
    enter('1.2349.567', 'insertText', 6);
    expect(box.value).toBe('12.349.567');
    expect(box.selectionStart).toBe(6);
  });

  it('drops the decimals of a pasted amount', () => {
    enter('Rp. 16.625.000,00', 'insertFromPaste');
    expect(fixture.componentInstance.value()).toBe(16_625_000);
  });

  it('is empty when there are no digits', () => {
    enter('abc', 'insertText');
    expect(box.value).toBe('');
    expect(fixture.componentInstance.value()).toBeNull();
  });
});
