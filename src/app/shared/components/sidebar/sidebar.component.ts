import { Component, signal } from '@angular/core';
import { MOCK_NAV_ITEMS } from '../../mocks/nav-items.mock';
import { SidebarMotivationalCardComponent } from './sidebar-motivational-card/sidebar-motivational-card.component';
import { SidebarNavComponent } from './sidebar-nav/sidebar-nav.component';

@Component({
  imports: [SidebarNavComponent, SidebarMotivationalCardComponent],
  selector: 'app-sidebar',
  styleUrl: './sidebar.component.scss',
  templateUrl: './sidebar.component.html',
})
export class SidebarComponent {
  protected readonly navItems = MOCK_NAV_ITEMS;
  protected readonly activeNavItem = signal('dashboard');
}
