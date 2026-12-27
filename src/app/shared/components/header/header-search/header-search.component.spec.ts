import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { HeaderSearchComponent } from './header-search.component';

describe('HeaderSearchComponent', () => {
  async function render(inputs: Record<string, string> = {}) {
    const bindings = Object.entries(inputs).map(([key, value]) => inputBinding(key, () => value));
    const fixture = TestBed.createComponent(HeaderSearchComponent, { bindings });
    await fixture.whenStable();
    const element: HTMLElement = fixture.nativeElement;
    return { element, input: element.querySelector('input') as HTMLInputElement };
  }

  it('renders an empty search field with the default placeholder', async () => {
    const { input } = await render();

    expect(input.type).toBe('search');
    expect(input.value).toBe('');
    expect(input.placeholder).toBe('Search courses, lessons, or topics...');
  });

  it('binds a custom query and placeholder', async () => {
    const { input } = await render({ query: 'signals', placeholder: 'Find a topic' });

    expect(input.value).toBe('signals');
    expect(input.placeholder).toBe('Find a topic');
  });

  it('labels the input and hides the icon from assistive technology', async () => {
    const { element, input } = await render();

    expect(input.getAttribute('aria-label')).toBeTruthy();
    expect(element.querySelector('svg')?.getAttribute('aria-hidden')).toBe('true');
  });

  it('is presentational, without a form or submit control', async () => {
    const { element } = await render();

    expect(element.querySelector('form, button')).toBeNull();
  });
});
