import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'spacex-metric-card',
  standalone: true,
  imports: [CommonModule, MatCardModule],
  template: `
    <mat-card class="metric-card">
      <mat-card-content>
        <div class="metric-title">{{ title }}</div>
        <div class="metric-value">{{ value }}</div>
        <div class="metric-unit" *ngIf="unit">{{ unit }}</div>
      </mat-card-content>
    </mat-card>
  `,
  styles: [`
    .metric-card { background: #1a1a2e; border: 1px solid rgba(0, 180, 216, 0.2); }
    .metric-title { font-size: 12px; color: rgba(255,255,255,0.6); text-transform: uppercase; letter-spacing: 1px; margin-bottom: 8px; }
    .metric-value { font-size: 36px; font-weight: 700; color: #00b4d8; }
    .metric-unit { font-size: 14px; color: rgba(255,255,255,0.5); margin-top: 4px; }
  `]
})
export class MetricCardComponent {
  @Input() title = '';
  @Input() value: string | number = '';
  @Input() unit = '';
}
