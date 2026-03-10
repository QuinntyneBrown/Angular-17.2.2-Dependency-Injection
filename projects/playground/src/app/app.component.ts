import { Component } from '@angular/core';
import { DashboardComponent } from '@spacex/components';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [DashboardComponent],
  template: '<spacex-dashboard></spacex-dashboard>',
})
export class AppComponent {}
