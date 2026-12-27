import { TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { HeaderActionsComponent } from './header-actions/header-actions.component';
import { HeaderComponent } from './header.component';

describe('HeaderComponent', () => {
  async function setup() {
    const fixture = TestBed.createComponent(HeaderComponent);
    await fixture.whenStable();
    return fixture;
  }

  it('composes the child components inside a header element', async () => {
    const element: HTMLElement = (await setup()).nativeElement;
    const children = ['brand', 'search', 'actions', 'user-profile'];

    for (const child of children) {
      expect(element.querySelector(`header app-header-${child}`)).not.toBeNull();
    }
  });

  it('toggles the theme when the actions component emits', async () => {
    const fixture = await setup();
    const actions: HeaderActionsComponent = fixture.debugElement.query(
      By.directive(HeaderActionsComponent),
    ).componentInstance;

    actions.themeToggle.emit();
    await fixture.whenStable();

    expect(actions.darkTheme()).toBe(false);
    expect(document.documentElement.getAttribute('data-theme')).toBe('light');

    actions.themeToggle.emit();
    await fixture.whenStable();

    expect(actions.darkTheme()).toBe(true);
    expect(document.documentElement.hasAttribute('data-theme')).toBe(false);
  });
});
