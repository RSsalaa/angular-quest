import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { NavItem } from '../../../../core/models/nav-item.model';
import { SidebarNavItemComponent } from './sidebar-nav-item.component';

describe('SidebarNavItemComponent', () => {
  const leaf: NavItem = { id: 'dashboard', label: 'Dashboard', icon: 'dashboard' };
  const parent: NavItem = {
    id: 'topics',
    label: 'Topics',
    icon: 'book',
    children: [
      { id: 'fundamentals', label: 'Fundamentals', icon: '' },
      { id: 'components', label: 'Components', icon: '' },
    ],
  };

  interface Options {
    active?: boolean;
    activeChildId?: string;
  }

  async function render(item: NavItem, options: Options = {}) {
    const onSelected = vi.fn();
    const bindings = [inputBinding('item', () => item), outputBinding('itemSelected', onSelected)];

    if (options.active !== undefined) {
      bindings.push(inputBinding('active', () => options.active));
    }
    if (options.activeChildId !== undefined) {
      bindings.push(inputBinding('activeChildId', () => options.activeChildId));
    }

    const fixture = TestBed.createComponent(SidebarNavItemComponent, { bindings });
    await fixture.whenStable();
    const element: HTMLElement = fixture.nativeElement;
    const button = () => element.querySelector('button.sidebar-nav-item') as HTMLButtonElement;

    return { element, button, onSelected, fixture };
  }

  describe('item without children', () => {
    it('renders the label and an inactive button by default', async () => {
      const { element, button } = await render(leaf);

      expect(element.textContent).toContain('Dashboard');
      expect(element.querySelector('app-icon')).not.toBeNull();
      expect(button().classList).not.toContain('sidebar-nav-item--active');
      expect(button().hasAttribute('aria-current')).toBe(false);
      expect(element.querySelector('ul')).toBeNull();
    });

    it('marks the active item with a class and aria-current', async () => {
      const { button } = await render(leaf, { active: true });

      expect(button().classList).toContain('sidebar-nav-item--active');
      expect(button().getAttribute('aria-current')).toBe('page');
    });

    it('emits its id when activated', async () => {
      const { button, onSelected } = await render(leaf);

      button().click();

      expect(onSelected).toHaveBeenCalledExactlyOnceWith('dashboard');
    });
  });

  describe('item with children', () => {
    it('starts collapsed with aria-expanded false and no list', async () => {
      const { element, button } = await render(parent);

      expect(button().getAttribute('aria-expanded')).toBe('false');
      expect(element.querySelector('ul')).toBeNull();
    });

    it('expands and collapses when the parent is activated', async () => {
      const { element, button, fixture } = await render(parent);

      button().click();
      await fixture.whenStable();
      expect(button().getAttribute('aria-expanded')).toBe('true');
      expect(element.querySelectorAll('ul li')).toHaveLength(2);

      button().click();
      await fixture.whenStable();
      expect(button().getAttribute('aria-expanded')).toBe('false');
      expect(element.querySelector('ul')).toBeNull();
    });

    it('does not emit a selection when only toggling', async () => {
      const { button, onSelected } = await render(parent);

      button().click();

      expect(onSelected).not.toHaveBeenCalled();
    });

    it('emits the child id and highlights the active child', async () => {
      const { element, button, onSelected, fixture } = await render(parent, {
        activeChildId: 'components',
      });
      button().click();
      await fixture.whenStable();
      const children = element.querySelectorAll<HTMLButtonElement>('.sidebar-nav-subitem');

      children[0].click();

      expect(onSelected).toHaveBeenCalledExactlyOnceWith('fundamentals');
      expect(children[1].classList).toContain('sidebar-nav-subitem--active');
      expect(children[1].getAttribute('aria-current')).toBe('page');
      expect(children[0].hasAttribute('aria-current')).toBe(false);
    });

    it('treats an empty children array as a plain item', async () => {
      const { button } = await render({ ...leaf, children: [] });

      expect(button().hasAttribute('aria-expanded')).toBe(false);
    });
  });
});
