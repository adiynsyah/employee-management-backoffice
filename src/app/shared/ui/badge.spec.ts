import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Badge } from './badge';

describe('Badge', () => {
  let fixture: ComponentFixture<Badge>;
  let element: HTMLElement;

  beforeEach(() => {
    fixture = TestBed.createComponent(Badge);
    element = fixture.nativeElement;
  });

  async function render(inputs: Record<string, unknown>): Promise<void> {
    for (const [name, value] of Object.entries(inputs)) {
      fixture.componentRef.setInput(name, value);
    }
    await fixture.whenStable();
  }

  it('shows the initials once there is a name', async () => {
    await render({ name: 'Ayu Pratama', username: 'ayu.pratama' });
    expect(element.querySelector('.photo')!.textContent.trim()).toBe('AP');
  });

  it('shows placeholders and an icon while the name is empty', async () => {
    await render({ name: '', username: '' });
    expect(element.querySelector('.photo svg')).not.toBeNull();
    expect(element.querySelector('.text')!.textContent).toContain('Your name');
  });

  it('shows the icon for someone who was not found', async () => {
    await render({ name: 'Not found', unknown: true });
    expect(element.querySelector('.photo svg')).not.toBeNull();
    expect(element.querySelector('.photo')!.textContent.trim()).toBe('');
  });
});
