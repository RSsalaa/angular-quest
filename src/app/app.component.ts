import { Component } from '@angular/core';
import { UiKitComponent } from './features/ui-kit/ui-kit.component';
import { AppLayoutComponent } from './layouts/app-layout/app-layout.component';

@Component({
  selector: 'app-root',
  imports: [AppLayoutComponent, UiKitComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {}
