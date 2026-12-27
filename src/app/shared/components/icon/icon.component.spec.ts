import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { IconComponent } from './icon.component';

describe('IconComponent', () => {
  async function render(name: string): Promise<HTMLElement> {
    const fixture = TestBed.createComponent(IconComponent, {
      bindings: [inputBinding('name', () => name)],
    });
    await fixture.whenStable();
    return fixture.nativeElement;
  }

  it('draws a known icon and hides it from assistive technology', async () => {
    const element = await render('dashboard');

    expect(element.querySelector('path')?.getAttribute('d')).toContain('M3 3h7v7H3z');
    expect(element.querySelector('svg')?.getAttribute('aria-hidden')).toBe('true');
  });

  it('draws nothing for an unknown or empty name', async () => {
    const element = await render('');

    expect(element.querySelector('path')?.getAttribute('d')).toBe('');
  });
});
