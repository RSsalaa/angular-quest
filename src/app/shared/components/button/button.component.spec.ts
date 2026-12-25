import { Component, inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { ButtonComponent, ButtonSize, ButtonType, ButtonVariant } from './button.component';

@Component({
  imports: [ButtonComponent],
  template: `
    <app-button>
      <span button-leading class="leading">L</span>
      Save changes
      <span button-trailing class="trailing">T</span>
    </app-button>
  `,
})
class TestHostComponent {}

describe('ButtonComponent', () => {
  async function render(options?: {
    variant?: ButtonVariant;
    size?: ButtonSize;
    type?: ButtonType;
    fullWidth?: boolean;
    disabled?: boolean;
    loading?: boolean;
  }) {
    const onPressed = vi.fn();
    const bindings = [outputBinding('pressed', onPressed)];

    if (options?.variant !== undefined) {
      const value = options.variant;
      bindings.push(inputBinding('variant', () => value));
    }
    if (options?.size !== undefined) {
      const value = options.size;
      bindings.push(inputBinding('size', () => value));
    }
    if (options?.type !== undefined) {
      const value = options.type;
      bindings.push(inputBinding('type', () => value));
    }
    if (options?.fullWidth !== undefined) {
      const value = options.fullWidth;
      bindings.push(inputBinding('fullWidth', () => value));
    }
    if (options?.disabled !== undefined) {
      const value = options.disabled;
      bindings.push(inputBinding('disabled', () => value));
    }
    if (options?.loading !== undefined) {
      const value = options.loading;
      bindings.push(inputBinding('loading', () => value));
    }

    const fixture = TestBed.createComponent(ButtonComponent, { bindings });
    await fixture.whenStable();
    const element: HTMLElement = fixture.nativeElement;
    return {
      fixture,
      component: fixture.componentInstance,
      button: element.querySelector('button') as HTMLButtonElement,
      element,
      onPressed,
    };
  }

  it('renders native button with default variant, size, and type', async () => {
    const { button, element } = await render();

    expect(button.type).toBe('button');
    expect(button.disabled).toBe(false);
    expect(button.getAttribute('aria-busy')).toBe('false');
    expect(button.classList).toContain('button--primary');
    expect(button.classList).toContain('button--md');
    expect(element.querySelector('.button__spinner')).toBeNull();
  });

  it('applies custom variants, sizes, type, and fullWidth', async () => {
    const variants: ButtonVariant[] = ['secondary', 'success', 'danger', 'ghost'];

    for (const variant of variants) {
      const { button } = await render({ variant, size: 'lg', type: 'submit', fullWidth: true });

      expect(button.classList).toContain(`button--${variant}`);
      expect(button.classList).toContain('button--lg');
      expect(button.classList).toContain('button--full-width');
      expect(button.type).toBe('submit');
    }

    const { button: smallReset } = await render({ size: 'sm', type: 'reset' });
    expect(smallReset.classList).toContain('button--sm');
    expect(smallReset.type).toBe('reset');
  });

  it('emits pressed when clicked in active state', async () => {
    const { button, onPressed } = await render();

    button.click();

    expect(onPressed).toHaveBeenCalledOnce();
  });

  it('disables button and blocks pressed when disabled is true', async () => {
    const { button, component, onPressed } = await render({ disabled: true });

    button.click();
    component.onClick();

    expect(button.disabled).toBe(true);
    expect(onPressed).not.toHaveBeenCalled();
  });

  it('shows spinner, sets aria-busy, and blocks pressed when loading is true', async () => {
    const { button, component, element, onPressed } = await render({ loading: true });

    button.click();
    component.onClick();

    expect(button.disabled).toBe(true);
    expect(button.getAttribute('aria-busy')).toBe('true');
    expect(button.classList).toContain('button--loading');
    expect(element.querySelector('.button__spinner')).not.toBeNull();
    expect(onPressed).not.toHaveBeenCalled();
  });

  it('projects leading, default, and trailing content slots', async () => {
    const fixture = TestBed.createComponent(TestHostComponent);
    await fixture.whenStable();
    const element: HTMLElement = fixture.nativeElement;

    expect(element.querySelector('.leading')?.textContent?.trim()).toBe('L');
    expect(element.querySelector('.button__label')?.textContent?.trim()).toBe('Save changes');
    expect(element.querySelector('.trailing')?.textContent?.trim()).toBe('T');
  });
});
