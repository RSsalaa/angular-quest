import { Component, computed, input, output } from '@angular/core';
import { HeaderUser } from '../../../../core/models/header-user.model';

@Component({
  selector: 'app-header-user-profile',
  templateUrl: './header-user-profile.component.html',
  styleUrl: './header-user-profile.component.scss',
})
export class HeaderUserProfileComponent {
  readonly user = input.required<HeaderUser>();
  readonly profileMenuToggle = output<void>();

  protected readonly initials = computed(() =>
    this.user()
      .displayName.trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((word) => word.charAt(0).toUpperCase())
      .join(''),
  );
}
