import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { AuthService } from '../../core/services/auth.service';
import { TrackingService, ShipmentListItem } from '../../core/services/tracking.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule, TranslateModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  shipments: ShipmentListItem[] = [];
  isLoading: boolean = false;
  error: string | null = null;
  currentUser: any = null;

  constructor(
    private authService: AuthService,
    private trackingService: TrackingService
  ) {}

  ngOnInit(): void {
    this.currentUser = this.authService.getCurrentUser();
    
    if (this.currentUser) {
      this.loadShipments();
    } else {
      this.error = 'User not found';
    }
  }

  /**
   * Load user's shipments
   */
  loadShipments(): void {
    if (!this.currentUser) return;

    this.isLoading = true;
    this.error = null;

    this.trackingService.getUserShipments(this.currentUser.id).subscribe({
      next: (shipments) => {
        this.isLoading = false;
        this.shipments = shipments;
      },
      error: (err) => {
        this.isLoading = false;
        this.error = 'Failed to load shipments. Please try again.';
        console.error('Error loading shipments:', err);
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
