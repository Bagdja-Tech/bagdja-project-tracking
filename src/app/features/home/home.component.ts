import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { TrackingService, TrackingResult } from '../../core/services/tracking.service';
import { TrackingResultComponent } from '../../shared/components/tracking-result/tracking-result.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule, TranslateModule, TrackingResultComponent],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {
  awbInput: string = '';
  trackingResult: TrackingResult | null = null;
  isLoading: boolean = false;
  error: string | null = null;
  hasSearched: boolean = false;

  constructor(private trackingService: TrackingService) {}

  ngOnInit(): void {
    // Component initialization
  }

  /**
   * Handle track shipment form submission
   */
  onTrackShipment(): void {
    if (!this.awbInput.trim()) {
      this.error = 'Please enter an AWB number';
      return;
    }

    this.hasSearched = true;
    this.isLoading = true;
    this.error = null;
    this.trackingResult = null;

    this.trackingService.trackShipment(this.awbInput.trim()).subscribe({
      next: (result) => {
        this.isLoading = false;
        if (result) {
          this.trackingResult = result;
          this.error = null;
        } else {
          this.error = 'Shipment not found. Please check your AWB number and try again.';
          this.trackingResult = null;
        }
      },
      error: (err) => {
        this.isLoading = false;
        this.error = 'An error occurred while tracking your shipment. Please try again later.';
        this.trackingResult = null;
        console.error('Tracking error:', err);
      }
    });
  }

  /**
   * Reset search and start new tracking
   */
  resetSearch(): void {
    this.awbInput = '';
    this.trackingResult = null;
    this.error = null;
    this.hasSearched = false;
    this.isLoading = false;
  }
}
