import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { LaunchDataService, Launch } from './launch-data.service';

export interface MissionMetrics {
  totalLaunches: number;
  successfulLaunches: number;
  failedLaunches: number;
  upcomingLaunches: number;
  successRate: number;
}

@Injectable()
export class MetricsService {
  constructor(private launchDataService: LaunchDataService) {}

  getMetrics(): Observable<MissionMetrics> {
    return this.launchDataService.getLaunches().pipe(
      map(launches => this.calculateMetrics(launches))
    );
  }

  calculateMetrics(launches: Launch[]): MissionMetrics {
    const total = launches.length;
    const successful = launches.filter(l => l.success === true).length;
    const failed = launches.filter(l => l.success === false).length;
    const upcoming = launches.filter(l => l.upcoming).length;
    const completed = successful + failed;
    return {
      totalLaunches: total,
      successfulLaunches: successful,
      failedLaunches: failed,
      upcomingLaunches: upcoming,
      successRate: completed > 0 ? Math.round((successful / completed) * 100) : 0,
    };
  }
}
