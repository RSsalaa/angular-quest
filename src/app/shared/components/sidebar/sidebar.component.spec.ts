import { TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { MOCK_NAV_ITEMS } from '../../mocks/nav-items.mock';
import { SidebarMotivationalCardComponent } from './sidebar-motivational-card/sidebar-motivational-card.component';
import { SidebarNavComponent } from './sidebar-nav/sidebar-nav.component';
import { SidebarComponent } from './sidebar.component';

describe('SidebarComponent', () => {
  async function render() {
    const fixture = TestBed.createComponent(SidebarComponent);
    await fixture.whenStable();
    const element: HTMLElement = fixture.nativeElement;
    const nav: SidebarNavComponent = fixture.debugElement.query(
      By.directive(SidebarNavComponent),
    ).componentInstance;

    return { fixture, element, nav };
  }

  it('renders an aside landmark composing the nav and the motivational card', async () => {
    const { fixture, element } = await render();

    expect(element.querySelector('aside')?.getAttribute('aria-label')).toBe('Sidebar');
    expect(fixture.debugElement.query(By.directive(SidebarNavComponent))).not.toBeNull();
    expect(
      fixture.debugElement.query(By.directive(SidebarMotivationalCardComponent)),
    ).not.toBeNull();
  });

  it('passes the mock navigation items to the nav', async () => {
    const { nav } = await render();

    expect(nav.items()).toEqual(MOCK_NAV_ITEMS);
  });

  it('starts with the dashboard active', async () => {
    const { nav, element } = await render();

    expect(nav.activeItem()).toBe('dashboard');
    expect(element.querySelectorAll('[aria-current="page"]')).toHaveLength(1);
  });

  it('moves the active state when another item is selected', async () => {
    const { fixture, nav, element } = await render();

    nav.activeItemChange.emit('quizzes');
    await fixture.whenStable();

    expect(nav.activeItem()).toBe('quizzes');
    expect(element.querySelector('[aria-current="page"]')?.textContent).toContain('Quizzes');
  });
});
