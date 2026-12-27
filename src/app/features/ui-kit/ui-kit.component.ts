import { Component, signal } from '@angular/core';
import {
  ButtonComponent,
  ButtonSize,
  ButtonVariant,
} from '../../shared/components/button/button.component';
import { IconComponent } from '../../shared/components/icon/icon.component';
import { SidebarMotivationalCardComponent } from '../../shared/components/sidebar/sidebar-motivational-card/sidebar-motivational-card.component';
import { SidebarNavItemComponent } from '../../shared/components/sidebar/sidebar-nav-item/sidebar-nav-item.component';
import { MOCK_NAV_ITEMS } from '../../shared/mocks/nav-items.mock';

@Component({
  selector: 'app-ui-kit',
  imports: [
    ButtonComponent,
    IconComponent,
    SidebarNavItemComponent,
    SidebarMotivationalCardComponent,
  ],
  templateUrl: './ui-kit.component.html',
  styleUrl: './ui-kit.component.scss',
})
export class UiKitComponent {
  protected readonly variants: ButtonVariant[] = [
    'primary',
    'secondary',
    'success',
    'danger',
    'ghost',
  ];
  protected readonly sizes: ButtonSize[] = ['sm', 'md', 'lg'];
  protected readonly navItems = MOCK_NAV_ITEMS;
  protected readonly iconNames = MOCK_NAV_ITEMS.map((item) => item.icon);

  protected readonly pressCount = signal(0);
  protected readonly activeNavItem = signal('dashboard');
  protected readonly cardActionCount = signal(0);
  protected readonly dropdownOpen = signal(false);
  protected readonly selectedDropdownOption = signal('');
  protected readonly dropdownOptions = ['Fundamentals', 'Components', 'Signals'];

  protected press(): void {
    this.pressCount.update((count) => count + 1);
  }

  protected toggleDropdown(): void {
    this.press();
    this.dropdownOpen.update((open) => !open);
  }

  protected selectDropdownOption(option: string): void {
    this.selectedDropdownOption.set(option);
    this.dropdownOpen.set(false);
  }
}
