import { Component, input, output } from '@angular/core';
import { ButtonComponent } from '../../button/button.component';

@Component({
  imports: [ButtonComponent],
  selector: 'app-sidebar-motivational-card',
  styleUrl: './sidebar-motivational-card.component.scss',
  templateUrl: './sidebar-motivational-card.component.html',
})
export class SidebarMotivationalCardComponent {
  readonly title = input('Master Angular');
  readonly text = input('Keep going and complete the next lesson!');
  readonly buttonLabel = input('Continue learning');
  readonly action = output<void>();
}
