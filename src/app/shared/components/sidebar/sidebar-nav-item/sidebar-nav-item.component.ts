import { Component, computed, input, output, signal } from '@angular/core';
import { IconComponent } from '../../icon/icon.component';
import { NavItem } from '../../../../core/models/nav-item.model';

@Component({
  imports: [IconComponent],
  selector: 'app-sidebar-nav-item',
  styleUrl: './sidebar-nav-item.component.scss',
  templateUrl: './sidebar-nav-item.component.html',
})
export class SidebarNavItemComponent {
  readonly item = input.required<NavItem>();
  readonly active = input(false);
  readonly activeChildId = input('');
  readonly itemSelected = output<string>();

  protected readonly expanded = signal(false);
  protected readonly hasChildren = computed(() => (this.item().children?.length ?? 0) > 0);

  protected toggle(): void {
    this.expanded.update((isExpanded) => !isExpanded);
  }
}
