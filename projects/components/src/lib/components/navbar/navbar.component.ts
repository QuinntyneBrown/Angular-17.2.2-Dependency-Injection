import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { ThemeService } from '../../services/theme.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'spacex-navbar',
  standalone: true,
  imports: [CommonModule, MatToolbarModule, MatButtonModule, MatIconModule, MatSlideToggleModule],
  template: `
    <mat-toolbar class="spacex-toolbar">
      <span class="logo">🚀 SpaceX Dashboard</span>
      <span class="spacer"></span>
      <mat-slide-toggle
        [checked]="(isDarkMode$ | async) === true"
        (change)="toggleTheme()"
        color="accent">
        <mat-icon>{{ (isDarkMode$ | async) ? 'dark_mode' : 'light_mode' }}</mat-icon>
      </mat-slide-toggle>
    </mat-toolbar>
  `,
  styles: [`
    .spacex-toolbar { background: #0d0d1a; border-bottom: 1px solid rgba(0, 180, 216, 0.3); }
    .logo { font-size: 20px; font-weight: 700; color: #00b4d8; letter-spacing: 1px; }
    .spacer { flex: 1; }
  `]
})
export class NavbarComponent {
  isDarkMode$: Observable<boolean>;

  constructor(private themeService: ThemeService) {
    this.isDarkMode$ = this.themeService.isDarkMode$;
  }

  toggleTheme(): void {
    this.themeService.toggleTheme();
  }
}
