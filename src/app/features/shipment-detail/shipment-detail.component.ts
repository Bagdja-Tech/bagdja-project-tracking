import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { TrackingService, ShipmentDetail } from '../../core/services/tracking.service';

@Component({
  selector: 'app-shipment-detail',
  standalone: true,
  imports: [CommonModule, RouterModule, TranslateModule],
  templateUrl: './shipment-detail.component.html',
  styleUrls: ['./shipment-detail.component.scss']
})
export class ShipmentDetailComponent implements OnInit {
  shipment: ShipmentDetail | null = null;
  isLoading: boolean = false;
  error: string | null = null;
  awb: string = '';

  constructor(
    private route: ActivatedRoute,
    private trackingService: TrackingService
  ) {}

  ngOnInit(): void {
    // Get AWB from route parameters
    this.route.params.subscribe(params => {
      this.awb = params['awb'];
      if (this.awb) {
        this.loadShipmentDetail();
      }
    });
  }

  /**
   * Load full shipment detail
   */
  loadShipmentDetail(): void {
    this.isLoading = true;
    this.error = null;

    this.trackingService.getShipmentDetail(this.awb).subscribe({
      next: (detail) => {
        this.isLoading = false;
        if (detail) {
          this.shipment = detail;
        } else {
          this.error = 'Shipment not found';
        }
      },
      error: (err) => {
        this.isLoading = false;
        this.error = 'Failed to load shipment details. Please try again.';
        console.error('Error loading shipment detail:', err);
      }
    });
  }

  /**
   * Get status badge class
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
