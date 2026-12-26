import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { FooterComponent } from '../../shared/components/footer/footer.component';
import { HeaderComponent } from '../../shared/components/header/header.component';
import { SidebarComponent } from '../../shared/components/sidebar/sidebar.component';
import { MOCK_TEAM_MEMBERS } from '../../shared/mocks/team-members.mock';
import { AppLayoutComponent } from './app-layout.component';

@Component({
  imports: [AppLayoutComponent],
  template: `<app-layout><p class="projected">Page content</p></app-layout>`,
})
class TestHostComponent {}

describe('AppLayoutComponent', () => {
  async function render() {
    const fixture = TestBed.createComponent(TestHostComponent);
    await fixture.whenStable();
    const element: HTMLElement = fixture.nativeElement;

    return { fixture, element };
  }

  it('composes the header, sidebar and footer', async () => {
    const { fixture } = await render();

    expect(fixture.debugElement.query(By.directive(HeaderComponent))).not.toBeNull();
    expect(fixture.debugElement.query(By.directive(SidebarComponent))).not.toBeNull();
    expect(fixture.debugElement.query(By.directive(FooterComponent))).not.toBeNull();
  });

  it('projects page content inside the main landmark', async () => {
    const { element } = await render();

    expect(element.querySelector('main .projected')?.textContent).toBe('Page content');
  });

  it('keeps the document order header, sidebar, main, footer', async () => {
    const { element } = await render();
    const order = ['app-header', 'app-sidebar', 'main', 'app-footer'].map(
      (selector) => element.querySelector(selector) as Element,
    );

    for (let i = 0; i < order.length - 1; i++) {
      expect(
        order[i].compareDocumentPosition(order[i + 1]) & Node.DOCUMENT_POSITION_FOLLOWING,
      ).toBeTruthy();
    }
  });

  it('passes the team members to the footer', async () => {
    const { fixture } = await render();
    const footer: FooterComponent = fixture.debugElement.query(
      By.directive(FooterComponent),
    ).componentInstance;

    expect(footer.teamMembers()).toEqual(MOCK_TEAM_MEMBERS);
  });
});
