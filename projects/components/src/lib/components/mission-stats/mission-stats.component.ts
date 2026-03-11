import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MetricCardComponent } from '../metric-card/metric-card.component';
import { MetricsService, MissionMetrics } from '../../services/metrics.service';
import { LaunchDataService } from '../../services/launch-data.service';
import { HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'spacex-mission-stats',
  standalone: true,
  imports: [CommonModule, MetricCardComponent, HttpClientModule],
  providers: [MetricsService, LaunchDataService],
  template: `
    <div class="stats-grid" *ngIf="metrics">
      <spacex-metric-card title="Total Launches" [value]="metrics.totalLaunches"></spacex-metric-card>
      <spacex-metric-card title="Successful" [value]="metrics.successfulLaunches"></spacex-metric-card>
      <spacex-metric-card title="Failed" [value]="metrics.failedLaunches"></spacex-metric-card>
      <spacex-metric-card title="Success Rate" [value]="metrics.successRate" unit="%"></spacex-metric-card>
      <spacex-metric-card title="Upcoming" [value]="metrics.upcomingLaunches"></spacex-metric-card>
    </div>
  `,
  styles: [`
    .stats-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); gap: 16px; }
  `]
})
export class MissionStatsComponent implements OnInit {
  metrics?: MissionMetrics;

  constructor(private metricsService: MetricsService) {}

  ngOnInit(): void {
    this.metricsService.getMetrics().subscribe(metrics => {
      this.metrics = metrics;
    });
  }
}
