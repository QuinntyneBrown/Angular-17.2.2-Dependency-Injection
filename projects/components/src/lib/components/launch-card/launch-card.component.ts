import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { StatusBadgeComponent, MissionStatus } from '../status-badge/status-badge.component';
import { Launch } from '../../services/launch-data.service';

@Component({
  selector: 'spacex-launch-card',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule, MatIconModule, StatusBadgeComponent],
  template: `
    <mat-card class="launch-card" *ngIf="launch">
      <mat-card-header>
        <img mat-card-avatar [src]="launch.links?.patch?.small || 'assets/spacex-logo.png'" [alt]="launch.name + ' patch'" class="mission-patch">
        <mat-card-title>{{ launch.name }}</mat-card-title>
        <mat-card-subtitle>#{{ launch.flight_number }} | {{ launch.date_utc | date:'mediumDate' }}</mat-card-subtitle>
      </mat-card-header>
      <mat-card-content>
        <spacex-status-badge [status]="missionStatus"></spacex-status-badge>
        <p class="details" *ngIf="launch.details">{{ launch.details | slice:0:120 }}...</p>
      </mat-card-content>
      <mat-card-actions>
        <a mat-button [href]="launch.links?.webcast" target="_blank" *ngIf="launch.links?.webcast">
          <mat-icon>play_circle</mat-icon> Watch
        </a>
      </mat-card-actions>
    </mat-card>
  `,
  styles: [`
    .launch-card { background: #1a1a2e; border: 1px solid rgba(0, 180, 216, 0.15); margin-bottom: 16px; }
    .mission-patch { border-radius: 50%; background: #0d0d1a; }
    .details { color: rgba(255,255,255,0.6); font-size: 14px; margin-top: 12px; line-height: 1.5; }
    a { color: #00b4d8; }
  `]
})
export class LaunchCardComponent {
  @Input() launch?: Launch;

  get missionStatus(): MissionStatus {
    if (!this.launch) return 'upcoming';
    if (this.launch.upcoming) return 'upcoming';
    if (this.launch.success) return 'success';
    return 'failure';
  }
}
