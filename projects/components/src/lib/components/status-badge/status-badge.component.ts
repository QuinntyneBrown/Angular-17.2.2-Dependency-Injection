import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

export type MissionStatus = 'success' | 'failure' | 'upcoming';

@Component({
  selector: 'spacex-status-badge',
  standalone: true,
  imports: [CommonModule],
  template: `
    <span class="status-badge" [ngClass]="'status-' + status">
      {{ statusLabel }}
    </span>
  `,
  styles: [`
    .status-badge {
      padding: 4px 12px;
      border-radius: 12px;
      font-size: 12px;
      font-weight: 600;
      text-transform: uppercase;
    }
    .status-success { background: rgba(0, 200, 83, 0.15); color: #00c853; border: 1px solid #00c853; }
    .status-failure { background: rgba(233, 69, 96, 0.15); color: #e94560; border: 1px solid #e94560; }
    .status-upcoming { background: rgba(0, 180, 216, 0.15); color: #00b4d8; border: 1px solid #00b4d8; }
  `]
})
export class StatusBadgeComponent {
  @Input() status: MissionStatus = 'upcoming';

  get statusLabel(): string {
    const labels: Record<MissionStatus, string> = {
      success: '✓ Success',
      failure: '✗ Failed',
      upcoming: '⟳ Upcoming',
    };
    return labels[this.status];
  }
}
