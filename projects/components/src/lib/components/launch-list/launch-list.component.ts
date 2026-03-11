import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { LaunchDataService, Launch } from '../../services/launch-data.service';
import { LaunchCardComponent } from '../launch-card/launch-card.component';
import { HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'spacex-launch-list',
  standalone: true,
  imports: [CommonModule, MatProgressSpinnerModule, LaunchCardComponent, HttpClientModule],
  providers: [LaunchDataService],
  template: `
    <div class="launch-list">
      <h2 class="section-title">Recent Launches</h2>
      <div *ngIf="loading" class="loading-spinner">
        <mat-spinner diameter="48"></mat-spinner>
      </div>
      <div *ngIf="!loading">
        <spacex-launch-card *ngFor="let launch of launches" [launch]="launch"></spacex-launch-card>
        <p *ngIf="launches.length === 0" class="no-data">No launches found.</p>
      </div>
    </div>
  `,
  styles: [`
    .section-title { color: #00b4d8; font-size: 20px; margin-bottom: 16px; }
    .loading-spinner { display: flex; justify-content: center; padding: 32px; }
    .no-data { color: rgba(255,255,255,0.4); text-align: center; padding: 32px; }
  `]
})
export class LaunchListComponent implements OnInit {
  launches: Launch[] = [];
  loading = true;

  constructor(private launchDataService: LaunchDataService) {}

  ngOnInit(): void {
    this.launchDataService.getPastLaunches().subscribe({
      next: (launches) => {
        this.launches = launches.slice(0, 10);
        this.loading = false;
      },
      error: () => { this.loading = false; }
    });
  }
}
