import { Component, input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-header-search',
  styleUrl: './header-search.component.scss',
  templateUrl: './header-search.component.html',
})
export class HeaderSearchComponent {
  readonly query = input('');
  readonly placeholder = input('Search courses, lessons, or topics...');
}
