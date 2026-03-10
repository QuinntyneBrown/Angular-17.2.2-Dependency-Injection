import { Component, Input, OnInit, OnDestroy, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CountdownService } from '../../services/countdown.service';
import { DateTimeService } from '../../services/date-time.service';

@Component({
  selector: 'spacex-countdown-timer',
  standalone: true,
  imports: [CommonModule],
  providers: [CountdownService, DateTimeService],
  template: `
    <div class="countdown" *ngIf="countdown$ | async as time">
      <ng-container *ngIf="!time.expired; else expired">
        <div class="time-unit">
          <span class="value">{{ time.days | number:'2.0-0' }}</span>
          <span class="label">Days</span>
        </div>
        <span class="separator">:</span>
        <div class="time-unit">
          <span class="value">{{ time.hours | number:'2.0-0' }}</span>
          <span class="label">Hours</span>
        </div>
        <span class="separator">:</span>
        <div class="time-unit">
          <span class="value">{{ time.minutes | number:'2.0-0' }}</span>
          <span class="label">Min</span>
        </div>
        <span class="separator">:</span>
        <div class="time-unit">
          <span class="value">{{ time.seconds | number:'2.0-0' }}</span>
          <span class="label">Sec</span>
        </div>
      </ng-container>
      <ng-template #expired>
        <span class="launched">🚀 Launched!</span>
      </ng-template>
    </div>
  `,
  styles: [`
    .countdown { display: flex; align-items: center; gap: 8px; font-family: monospace; }
    .time-unit { display: flex; flex-direction: column; align-items: center; }
    .value { font-size: 28px; font-weight: 700; color: #00b4d8; }
    .label { font-size: 10px; color: rgba(255,255,255,0.5); text-transform: uppercase; }
    .separator { font-size: 28px; color: #00b4d8; margin-bottom: 12px; }
    .launched { font-size: 20px; color: #00c853; }
  `]
})
export class CountdownTimerComponent implements OnInit, OnDestroy, OnChanges {
  @Input() targetDate?: Date;
  countdown$ = this.countdownService.countdown;

  constructor(private countdownService: CountdownService) {}

  ngOnInit(): void {
    if (this.targetDate) {
      this.countdownService.start(this.targetDate);
    }
  }

  ngOnChanges(): void {
    if (this.targetDate) {
      this.countdownService.start(this.targetDate);
    }
  }

  ngOnDestroy(): void {
    this.countdownService.stop();
  }
}
