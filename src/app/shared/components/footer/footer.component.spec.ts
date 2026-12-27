import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { TeamMember } from '../../../core/models/team-member.model';
import { MOCK_TEAM_MEMBERS } from '../../mocks/team-members.mock';
import { FooterComponent } from './footer.component';

describe('FooterComponent', () => {
  async function render(inputs: Record<string, string | number | TeamMember[]> = {}) {
    const bindings = Object.entries(inputs).map(([key, value]) => inputBinding(key, () => value));
    const fixture = TestBed.createComponent(FooterComponent, { bindings });
    await fixture.whenStable();
    const element: HTMLElement = fixture.nativeElement;

    return {
      element,
      links: Array.from(element.querySelectorAll<HTMLAnchorElement>('a')),
    };
  }

  it('renders defaults inside a footer element', async () => {
    const { element, links } = await render();
    const year = new Date().getFullYear();

    expect(element.querySelector('footer')).not.toBeNull();
    expect(element.textContent).toContain('Angular Quest Team');
    expect(element.textContent).toContain(String(year));
    expect(links.map((link) => link.textContent?.trim())).toEqual([
      'Repository',
      'RS School Angular Course',
    ]);
    expect(element.querySelectorAll('li')).toHaveLength(0);
  });

  it('links to the team repository and the course', async () => {
    const { links } = await render();

    expect(links[0].href).toBe('https://github.com/RSsalaa/angular-quest');
    expect(links[1].href).toBe('https://rs.school/courses/angular');
  });

  it('renders custom inputs', async () => {
    const { element, links } = await render({
      teamName: 'Quest Squad',
      teamGitHubUrl: 'https://github.com/squad/repo',
      year: 2030,
      courseName: 'Angular 2030',
      courseUrl: 'https://example.com/course',
    });

    expect(element.textContent).toContain('Quest Squad');
    expect(element.textContent).toContain('2030');
    expect(links[0].href).toBe('https://github.com/squad/repo');
    expect(links[1].textContent?.trim()).toBe('Angular 2030');
    expect(links[1].href).toBe('https://example.com/course');
  });

  it('renders a profile link for each team member', async () => {
    const { element } = await render({ teamMembers: MOCK_TEAM_MEMBERS });
    const members = Array.from(element.querySelectorAll<HTMLAnchorElement>('li a'));

    expect(members).toHaveLength(2);
    expect(members.map((link) => link.textContent?.trim())).toEqual(
      MOCK_TEAM_MEMBERS.map((member) => member.name),
    );
    expect(members.map((link) => link.href)).toEqual(
      MOCK_TEAM_MEMBERS.map((member) => member.githubUrl),
    );
  });

  it('opens every link in a new tab safely', async () => {
    const { links } = await render({ teamMembers: MOCK_TEAM_MEMBERS });

    expect(links).toHaveLength(4);
    for (const link of links) {
      expect(link.target).toBe('_blank');
      expect(link.rel).toContain('noopener');
    }
  });
});
