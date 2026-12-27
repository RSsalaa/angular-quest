import { TestBed } from '@angular/core/testing';
import { MOCK_NAV_ITEMS } from '../../shared/mocks/nav-items.mock';
import { UiKitComponent } from './ui-kit.component';

describe('UiKitComponent', () => {
  async function render() {
    const fixture = TestBed.createComponent(UiKitComponent);
    await fixture.whenStable();
    const element: HTMLElement = fixture.nativeElement;

    return { fixture, element };
  }

  function status(element: HTMLElement, label: string): string {
    return (
      Array.from(element.querySelectorAll('.ui-kit__status'))
        .map((node) => node.textContent?.trim() ?? '')
        .find((text) => text.startsWith(label)) ?? ''
    );
  }

  it('has one h1 and a section heading for each group', async () => {
    const { element } = await render();
    const headings = Array.from(element.querySelectorAll('h2')).map((h) => h.textContent?.trim());

    expect(element.querySelectorAll('h1')).toHaveLength(1);
    expect(headings).toEqual(['Buttons', 'Sidebar components', 'Icons']);
  });

  it('shows a button for every variant and size', async () => {
    const { element } = await render();

    expect(element.querySelectorAll('.ui-kit__row--variants app-button')).toHaveLength(5);
    expect(element.querySelectorAll('.ui-kit__row--sizes app-button')).toHaveLength(3);
  });

  it('counts presses of enabled buttons only', async () => {
    const { fixture, element } = await render();

    element.querySelector<HTMLButtonElement>('.ui-kit__row--variants button')?.click();
    element
      .querySelectorAll<HTMLButtonElement>('.ui-kit__row--states button')
      .forEach((button) => button.click());
    await fixture.whenStable();

    expect(status(element, 'Presses')).toBe('Presses: 1');
  });

  it('marks the selected navigation item as current', async () => {
    const { fixture, element } = await render();
    const quizzes = Array.from(
      element.querySelectorAll<HTMLButtonElement>('.ui-kit__nav button'),
    ).find((button) => button.textContent?.includes('Quizzes'));

    quizzes?.click();
    await fixture.whenStable();

    expect(quizzes?.getAttribute('aria-current')).toBe('page');
  });

  it('counts motivational card actions', async () => {
    const { fixture, element } = await render();

    element.querySelector<HTMLButtonElement>('.ui-kit__card button')?.click();
    await fixture.whenStable();

    expect(status(element, 'Card actions')).toBe('Card actions: 1');
  });

  it('lists an icon for every navigation item', async () => {
    const { element } = await render();

    expect(element.querySelectorAll('.ui-kit__icons app-icon')).toHaveLength(MOCK_NAV_ITEMS.length);
  });

  it('toggles the trailing icon dropdown and selects an option', async () => {
    const { fixture, element } = await render();
    const toggle = element.querySelector<HTMLButtonElement>('.ui-kit__dropdown app-button button');

    expect(element.querySelector('.ui-kit__dropdown-menu')).toBeNull();

    toggle?.click();
    await fixture.whenStable();

    const items = element.querySelectorAll<HTMLButtonElement>('.ui-kit__dropdown-item');
    expect(items).toHaveLength(3);

    items[1]?.click();
    await fixture.whenStable();

    expect(element.querySelector('.ui-kit__dropdown-menu')).toBeNull();
    expect(toggle?.textContent?.trim()).toBe('Components');
  });
});
