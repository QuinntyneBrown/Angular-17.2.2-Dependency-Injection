import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LaunchDataService, Launch } from '../../services/launch-data.service';
import { NavbarComponent } from '../navbar/navbar.component';
import { MissionStatsComponent } from '../mission-stats/mission-stats.component';
import { LaunchListComponent } from '../launch-list/launch-list.component';
import { CountdownTimerComponent } from '../countdown-timer/countdown-timer.component';
import { HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'spacex-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    NavbarComponent,
    MissionStatsComponent,
    LaunchListComponent,
    CountdownTimerComponent,
    HttpClientModule,
  ],
  providers: [LaunchDataService],
  template: `
    <div class="dashboard">
      <spacex-navbar></spacex-navbar>
      <main class="dashboard-content">
        <section class="hero" *ngIf="nextLaunch">
          <h1 class="next-launch-title">Next Launch: {{ nextLaunch.name }}</h1>
          <spacex-countdown-timer [targetDate]="nextLaunchDate"></spacex-countdown-timer>
        </section>
        <section class="stats-section">
          <spacex-mission-stats></spacex-mission-stats>
        </section>
        <section class="launches-section">
          <spacex-launch-list></spacex-launch-list>
        </section>
      </main>
    </div>
  `,
  styles: [`
    .dashboard { min-height: 100vh; background: #0d0d1a; color: #ffffff; }
    .dashboard-content { max-width: 1200px; margin: 0 auto; padding: 24px; }
    .hero { text-align: center; padding: 48px 0; border-bottom: 1px solid rgba(0,180,216,0.2); margin-bottom: 32px; }
    .next-launch-title { font-size: 28px; color: #ffffff; margin-bottom: 24px; }
    .stats-section { margin-bottom: 32px; }
    .launches-section { margin-bottom: 32px; }
  `]
})
export class DashboardComponent implements OnInit {
  nextLaunch?: Launch;
  nextLaunchDate?: Date;

  constructor(private launchDataService: LaunchDataService) {}

  ngOnInit(): void {
    this.launchDataService.getUpcomingLaunches().subscribe(launches => {
      if (launches.length > 0) {
        this.nextLaunch = launches[0];
        this.nextLaunchDate = new Date(launches[0].date_utc);
      }
    });
  }
}
