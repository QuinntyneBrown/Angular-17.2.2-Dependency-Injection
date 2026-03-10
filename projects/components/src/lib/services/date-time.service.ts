import { Injectable } from '@angular/core';

@Injectable()
export class DateTimeService {
  now(): Date {
    return new Date();
  }

  getTimeDifferenceMs(target: Date): number {
    return target.getTime() - this.now().getTime();
  }

  formatDuration(ms: number): { days: number; hours: number; minutes: number; seconds: number } {
    const totalSeconds = Math.max(0, Math.floor(ms / 1000));
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    return { days, hours, minutes, seconds };
  }
}
