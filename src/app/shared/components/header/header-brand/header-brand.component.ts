import { Component, input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-header-brand',
  styleUrl: './header-brand.component.scss',
  templateUrl: './header-brand.component.html',
})
export class HeaderBrandComponent {
  readonly name = input('Angular Quest');
  readonly logoUrl = input('assets/angular-logo.png');
  readonly tagline = input('');
}
