import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
import { TrackingResult } from '../../../core/services/tracking.service';

@Component({
  selector: 'app-tracking-result',
  standalone: true,
  imports: [CommonModule, TranslateModule],
  templateUrl: './tracking-result.component.html',
  styleUrls: ['./tracking-result.component.scss']
})
export class TrackingResultComponent {
  @Input() trackingData: TrackingResult | null = null;
  @Input() isLoading: boolean = false;
  @Input() error: string | null = null;

  /**
   * Get status badge class based on status
   */
  getStatusClass(status: string): string {
    const statusLower = status.toLowerCase();
    if (statusLower.includes('delivered')) {
      return 'status-badge status-success';
    } else if (statusLower.includes('transit')) {
      return 'status-badge status-transit';
    } else if (statusLower.includes('delivery')) {
      return 'status-badge status-delivery';
    }
    return 'status-badge status-default';
  }
}
