import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { HeaderActionsComponent } from './header-actions.component';

describe('HeaderActionsComponent', () => {
  async function render(darkTheme?: boolean) {
    const onToggle = vi.fn();
    const bindings = [outputBinding('themeToggle', onToggle)];

    if (darkTheme !== undefined) {
      bindings.push(inputBinding('darkTheme', () => darkTheme));
    }

    const fixture = TestBed.createComponent(HeaderActionsComponent, { bindings });
    await fixture.whenStable();
    const element: HTMLElement = fixture.nativeElement;
    return { button: element.querySelector('button') as HTMLButtonElement, onToggle };
  }

  it('renders a labelled native button that defaults to the dark theme', async () => {
    const { button } = await render();

    expect(button.type).toBe('button');
    expect(button.getAttribute('aria-label')).toBe('Toggle dark theme');
    expect(button.getAttribute('aria-pressed')).toBe('true');
    expect(button.classList).toContain('header-actions__button');
  });

  it('reflects a custom theme input', async () => {
    const { button } = await render(false);

    expect(button.getAttribute('aria-pressed')).toBe('false');
  });

  it('emits themeToggle only when activated', async () => {
    const { button, onToggle } = await render();
    expect(onToggle).not.toHaveBeenCalled();

    button.click();

    expect(onToggle).toHaveBeenCalledOnce();
  });
});
