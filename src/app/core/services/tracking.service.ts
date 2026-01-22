import { Injectable } from '@angular/core';
import { Observable, of, delay } from 'rxjs';

export interface TrackingResult {
  awb: string;
  status: string;
  currentCity: string;
  lastUpdated: string;
  // Note: No sender/receiver data as per requirements
}

@Injectable({
  providedIn: 'root'
})
export class TrackingService {
  // Mock tracking data
  private mockTrackingData: { [awb: string]: TrackingResult } = {
    'AWB123456789': {
      awb: 'AWB123456789',
      status: 'In Transit',
      currentCity: 'Dubai',
      lastUpdated: '2024-01-15 14:30:00'
    },
    'AWB987654321': {
      awb: 'AWB987654321',
      status: 'Out for Delivery',
      currentCity: 'Riyadh',
      lastUpdated: '2024-01-15 16:45:00'
    },
    'AWB555666777': {
      awb: 'AWB555666777',
      status: 'Delivered',
      currentCity: 'Cairo',
      lastUpdated: '2024-01-14 10:20:00'
    },
    'TEST001': {
      awb: 'TEST001',
      status: 'In Transit',
      currentCity: 'Jeddah',
      lastUpdated: '2024-01-15 18:00:00'
    }
  };

  /**
   * Track shipment by AWB number
   * Simulates API call with delay
   */
  trackShipment(awb: string): Observable<TrackingResult | null> {
    // Simulate network delay
    const result = this.mockTrackingData[awb.toUpperCase()] || null;
    return of(result).pipe(delay(800));
  }

  /**
   * Get all available mock AWB numbers for testing
   */
  getAvailableAWB(): string[] {
    return Object.keys(this.mockTrackingData);
  }
}
