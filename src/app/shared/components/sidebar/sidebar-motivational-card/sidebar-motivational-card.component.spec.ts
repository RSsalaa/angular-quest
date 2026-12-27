import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { SidebarMotivationalCardComponent } from './sidebar-motivational-card.component';

describe('SidebarMotivationalCardComponent', () => {
  async function render(options?: { title?: string; text?: string; buttonLabel?: string }) {
    const onAction = vi.fn();
    const bindings = [outputBinding('action', onAction)];

    if (options?.title !== undefined) {
      const value = options.title;
      bindings.push(inputBinding('title', () => value));
    }
    if (options?.text !== undefined) {
      const value = options.text;
      bindings.push(inputBinding('text', () => value));
    }
    if (options?.buttonLabel !== undefined) {
      const value = options.buttonLabel;
      bindings.push(inputBinding('buttonLabel', () => value));
    }

    const fixture = TestBed.createComponent(SidebarMotivationalCardComponent, { bindings });
    await fixture.whenStable();
    const element: HTMLElement = fixture.nativeElement;

    return {
      element,
      title: element.querySelector('.motivational-card__title')?.textContent?.trim(),
      text: element.querySelector('.motivational-card__text')?.textContent?.trim(),
      button: element.querySelector('app-button button') as HTMLButtonElement,
      onAction,
    };
  }

  it('renders default motivational content and CTA button', async () => {
    const { title, text, button, onAction } = await render();

    expect(title).toBe('Master Angular');
    expect(text).toBe('Keep going and complete the next lesson!');
    expect(button.textContent?.trim()).toBe('Continue learning');
    expect(button.classList).toContain('button--primary');
    expect(button.classList).toContain('button--sm');
    expect(button.classList).toContain('button--full-width');
    expect(onAction).not.toHaveBeenCalled();
  });

  it('renders custom inputs when provided', async () => {
    const { title, text, button } = await render({
      title: 'Keep Going',
      text: 'Finish Sprint 1 today!',
      buttonLabel: 'Open Tasks',
    });

    expect(title).toBe('Keep Going');
    expect(text).toBe('Finish Sprint 1 today!');
    expect(button.textContent?.trim()).toBe('Open Tasks');
  });

  it('emits action only when CTA button is clicked', async () => {
    const { button, onAction } = await render();
    expect(onAction).not.toHaveBeenCalled();

    button.click();

    expect(onAction).toHaveBeenCalledOnce();
  });
});
