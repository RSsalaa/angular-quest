import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { NavItem } from '../../../../core/models/nav-item.model';
import { MOCK_NAV_ITEMS } from '../../../mocks/nav-items.mock';
import { SidebarNavItemComponent } from '../sidebar-nav-item/sidebar-nav-item.component';
import { SidebarNavComponent } from './sidebar-nav.component';

describe('SidebarNavComponent', () => {
  async function render(items: NavItem[], activeItem?: string) {
    const onChange = vi.fn();
    const bindings = [
      inputBinding('items', () => items),
      outputBinding('activeItemChange', onChange),
    ];

    if (activeItem !== undefined) {
      bindings.push(inputBinding('activeItem', () => activeItem));
    }

    const fixture = TestBed.createComponent(SidebarNavComponent, { bindings });
    await fixture.whenStable();
    const element: HTMLElement = fixture.nativeElement;
    const navItems = fixture.debugElement
      .queryAll(By.directive(SidebarNavItemComponent))
      .map((debug) => debug.componentInstance as SidebarNavItemComponent);

    return { element, navItems, onChange, fixture };
  }

  it('wraps the navigation in a labelled nav landmark', async () => {
    const { element } = await render(MOCK_NAV_ITEMS);

    expect(element.querySelector('nav')?.getAttribute('aria-label')).toBe('Primary navigation');
  });

  it('renders nothing for an empty array', async () => {
    const { element, navItems } = await render([]);

    expect(navItems).toHaveLength(0);
    expect(element.querySelectorAll('li')).toHaveLength(0);
  });

  it('delegates each item to a nav item component, in order', async () => {
    const { element, navItems } = await render(MOCK_NAV_ITEMS);

    expect(navItems.map((component) => component.item().id)).toEqual(
      MOCK_NAV_ITEMS.map((item) => item.id),
    );
    expect(element.querySelectorAll(':scope > nav > ul > li')).toHaveLength(MOCK_NAV_ITEMS.length);
  });

  it('renders the required labels', async () => {
    const { element } = await render(MOCK_NAV_ITEMS);
    const labels = [
      'Dashboard',
      'Topics',
      'Quizzes',
      'Practice Lab',
      'Tasks',
      'Community',
      'Profile',
      'Admin / Moderation',
    ];

    for (const label of labels) {
      expect(element.textContent).toContain(label);
    }
  });

  it('marks only the item matching activeItem as active', async () => {
    const { element, navItems } = await render(MOCK_NAV_ITEMS, 'quizzes');

    expect(navItems.filter((component) => component.active())).toHaveLength(1);
    expect(navItems.find((component) => component.active())?.item().id).toBe('quizzes');
    expect(element.querySelectorAll('[aria-current="page"]')).toHaveLength(1);
  });

  it('has no active item by default', async () => {
    const { navItems } = await render(MOCK_NAV_ITEMS);

    expect(navItems.every((component) => !component.active())).toBe(true);
  });

  it('passes the active id down so nested items can highlight a child', async () => {
    const { navItems } = await render(MOCK_NAV_ITEMS, 'fundamentals');

    expect(navItems.every((component) => component.activeChildId() === 'fundamentals')).toBe(true);
  });

  it('forwards a selection from an item through activeItemChange', async () => {
    const { element, onChange } = await render(MOCK_NAV_ITEMS);

    element.querySelector<HTMLButtonElement>('button')?.click();

    expect(onChange).toHaveBeenCalledExactlyOnceWith('dashboard');
  });

  it('forwards a nested selection after expanding a group', async () => {
    const { element, onChange, fixture } = await render(MOCK_NAV_ITEMS);
    const buttons = element.querySelectorAll<HTMLButtonElement>('button[aria-expanded]');

    buttons[0].click();
    await fixture.whenStable();
    element.querySelector<HTMLButtonElement>('.sidebar-nav-subitem')?.click();

    expect(onChange).toHaveBeenCalledExactlyOnceWith('fundamentals');
  });
});
