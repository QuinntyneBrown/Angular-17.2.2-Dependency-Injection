import { Injectable, OnDestroy } from '@angular/core';
import { BehaviorSubject, interval, Subscription } from 'rxjs';
import { DateTimeService } from './date-time.service';

export interface CountdownTime {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  expired: boolean;
}

@Injectable()
export class CountdownService implements OnDestroy {
  private countdown$ = new BehaviorSubject<CountdownTime>({ days: 0, hours: 0, minutes: 0, seconds: 0, expired: false });
  readonly countdown = this.countdown$.asObservable();
  private subscription?: Subscription;

  constructor(private dateTimeService: DateTimeService) {}

  start(targetDate: Date): void {
    this.stop();
    this.update(targetDate);
    this.subscription = interval(1000).subscribe(() => this.update(targetDate));
  }

  stop(): void {
    this.subscription?.unsubscribe();
  }

  private update(targetDate: Date): void {
    const ms = this.dateTimeService.getTimeDifferenceMs(targetDate);
    if (ms <= 0) {
      this.countdown$.next({ days: 0, hours: 0, minutes: 0, seconds: 0, expired: true });
      this.stop();
      return;
    }
    const { days, hours, minutes, seconds } = this.dateTimeService.formatDuration(ms);
    this.countdown$.next({ days, hours, minutes, seconds, expired: false });
  }

  ngOnDestroy(): void {
    this.stop();
  }
}
