import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { HeaderUser } from '../../../../core/models/header-user.model';
import { HeaderUserProfileComponent } from './header-user-profile.component';

describe('HeaderUserProfileComponent', () => {
  const defaultUser: HeaderUser = { displayName: 'Alex Carter', role: 'Frontend Developer' };

  async function render(user: HeaderUser = defaultUser) {
    const onToggle = vi.fn();
    const fixture = TestBed.createComponent(HeaderUserProfileComponent, {
      bindings: [inputBinding('user', () => user), outputBinding('profileMenuToggle', onToggle)],
    });
    await fixture.whenStable();
    const element: HTMLElement = fixture.nativeElement;
    return { element, onToggle };
  }

  const text = (element: HTMLElement, part: string) =>
    element.querySelector(`.header-profile__${part}`)?.textContent?.trim();

  it('renders the name, role and initials fallback', async () => {
    const { element } = await render();

    expect(text(element, 'name')).toBe('Alex Carter');
    expect(text(element, 'role')).toBe('Frontend Developer');
    expect(text(element, 'avatar')).toBe('AC');
    expect(element.querySelector('img')).toBeNull();
  });

  it('builds at most two initials from an untidy name', async () => {
    const { element } = await render({ displayName: '  nika  van saladze ', role: 'Mentor' });

    expect(text(element, 'avatar')).toBe('NV');
  });

  it('renders the avatar image when a URL exists', async () => {
    const { element } = await render({ ...defaultUser, avatarUrl: 'avatar.png' });

    expect(element.querySelector('img')?.getAttribute('src')).toBe('avatar.png');
  });

  it('emits profileMenuToggle when the labelled button is clicked', async () => {
    const { element, onToggle } = await render();
    const button = element.querySelector('button') as HTMLButtonElement;

    button.click();

    expect(button.type).toBe('button');
    expect(button.getAttribute('aria-label')).toContain('Alex Carter');
    expect(onToggle).toHaveBeenCalledOnce();
  });
});
