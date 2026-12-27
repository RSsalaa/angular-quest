import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { HeaderBrandComponent } from './header-brand.component';

describe('HeaderBrandComponent', () => {
  async function render(inputs: Record<string, string> = {}): Promise<HTMLElement> {
    const bindings = Object.entries(inputs).map(([key, value]) => inputBinding(key, () => value));
    const fixture = TestBed.createComponent(HeaderBrandComponent, { bindings });
    await fixture.whenStable();
    return fixture.nativeElement;
  }

  const text = (element: HTMLElement, part: string) =>
    element.querySelector(`.header-brand__${part}`)?.textContent?.trim();

  it('renders the default name and logo without a tagline', async () => {
    const element = await render();

    expect(text(element, 'name')).toBe('Angular Quest');
    expect(element.querySelector('img')?.getAttribute('src')).toBe('assets/angular-logo.png');
    expect(element.querySelector('.header-brand__tagline')).toBeNull();
  });

  it('renders custom inputs', async () => {
    const element = await render({
      name: 'Angular Learn',
      logoUrl: 'logo.png',
      tagline: 'Learning platform',
    });

    expect(text(element, 'name')).toBe('Angular Learn');
    expect(text(element, 'tagline')).toBe('Learning platform');
    expect(element.querySelector('img')?.getAttribute('src')).toBe('logo.png');
  });

  it('marks the logo as decorative', async () => {
    const element = await render();

    expect(element.querySelector('img')?.getAttribute('alt')).toBe('');
  });
});
