import { Injectable } from '@angular/core';
import { Observable, of, delay } from 'rxjs';

/**
 * Public tracking result - limited data for unauthenticated users
 */
export interface TrackingResult {
  awb: string;
  status: string;
  currentCity: string;
  lastUpdated: string;
  // Note: No sender/receiver data as per requirements for public view
}

/**
 * Full shipment detail - complete data for authenticated users
 */
export interface ShipmentDetail {
  awb: string;
  status: string;
  currentCity: string;
  lastUpdated: string;
  // Full data for authenticated users
  sender: {
    name: string;
    address: string;
    city: string;
    country: string;
    phone: string;
  };
  receiver: {
    name: string;
    address: string;
    city: string;
    country: string;
    phone: string;
  };
  shipmentInfo: {
    weight: string;
    dimensions: string;
    packageType: string;
    declaredValue: string;
  };
  timeline: TimelineEvent[];
  estimatedDelivery: string;
}

export interface TimelineEvent {
  city: string;
  status: string;
  date: string;
  time: string;
  description?: string;
}

/**
 * Shipment list item for dashboard
 */
export interface ShipmentListItem {
  awb: string;
  status: string;
  origin: string;
  destination: string;
  eta: string;
  lastUpdated: string;
}

@Injectable({
  providedIn: 'root'
})
export class TrackingService {
  // Mock tracking data - public view (limited data)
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

  // Full shipment details - authenticated view (complete data)
  private mockShipmentDetails: { [awb: string]: ShipmentDetail } = {
    'AWB123456789': {
      awb: 'AWB123456789',
      status: 'In Transit',
      currentCity: 'Dubai',
      lastUpdated: '2024-01-15 14:30:00',
      sender: {
        name: 'Ahmed Al-Mansouri',
        address: '123 Business District, Tower A, Suite 501',
        city: 'Dubai',
        country: 'United Arab Emirates',
        phone: '+971 50 123 4567'
      },
      receiver: {
        name: 'Sarah Johnson',
        address: '456 Main Street, Apartment 12B',
        city: 'Riyadh',
        country: 'Saudi Arabia',
        phone: '+966 50 987 6543'
      },
      shipmentInfo: {
        weight: '15.5 kg',
        dimensions: '45cm x 35cm x 30cm',
        packageType: 'Document & Parcel',
        declaredValue: 'USD 1,500.00'
      },
      timeline: [
        {
          city: 'Dubai',
          status: 'Picked Up',
          date: '2024-01-10',
          time: '09:30',
          description: 'Package collected from sender'
        },
        {
          city: 'Dubai',
          status: 'In Transit',
          date: '2024-01-10',
          time: '14:00',
          description: 'Departed from origin facility'
        },
        {
          city: 'Dubai',
          status: 'In Transit',
          date: '2024-01-12',
          time: '10:15',
          description: 'Arrived at sorting facility'
        },
        {
          city: 'Dubai',
          status: 'In Transit',
          date: '2024-01-15',
          time: '14:30',
          description: 'In transit to destination'
        }
      ],
      estimatedDelivery: '2024-01-18'
    },
    'AWB987654321': {
      awb: 'AWB987654321',
      status: 'Out for Delivery',
      currentCity: 'Riyadh',
      lastUpdated: '2024-01-15 16:45:00',
      sender: {
        name: 'Mohammed Hassan',
        address: '789 King Fahd Road, Building 5',
        city: 'Jeddah',
        country: 'Saudi Arabia',
        phone: '+966 12 345 6789'
      },
      receiver: {
        name: 'Fatima Al-Zahra',
        address: '321 Al Olaya Street, Villa 8',
        city: 'Riyadh',
        country: 'Saudi Arabia',
        phone: '+966 11 234 5678'
      },
      shipmentInfo: {
        weight: '8.2 kg',
        dimensions: '40cm x 30cm x 25cm',
        packageType: 'Parcel',
        declaredValue: 'USD 850.00'
      },
      timeline: [
        {
          city: 'Jeddah',
          status: 'Picked Up',
          date: '2024-01-08',
          time: '11:00',
          description: 'Package collected from sender'
        },
        {
          city: 'Jeddah',
          status: 'In Transit',
          date: '2024-01-08',
          time: '16:30',
          description: 'Departed from origin facility'
        },
        {
          city: 'Riyadh',
          status: 'In Transit',
          date: '2024-01-13',
          time: '09:00',
          description: 'Arrived at destination city'
        },
        {
          city: 'Riyadh',
          status: 'Out for Delivery',
          date: '2024-01-15',
          time: '16:45',
          description: 'Out for delivery to recipient'
        }
      ],
      estimatedDelivery: '2024-01-15'
    },
    'AWB555666777': {
      awb: 'AWB555666777',
      status: 'Delivered',
      currentCity: 'Cairo',
      lastUpdated: '2024-01-14 10:20:00',
      sender: {
        name: 'Omar Ibrahim',
        address: '555 Nile Corniche, Office 203',
        city: 'Cairo',
        country: 'Egypt',
        phone: '+20 2 1234 5678'
      },
      receiver: {
        name: 'Layla Mohamed',
        address: '777 Zamalek District, Apartment 4C',
        city: 'Cairo',
        country: 'Egypt',
        phone: '+20 2 9876 5432'
      },
      shipmentInfo: {
        weight: '12.0 kg',
        dimensions: '50cm x 40cm x 35cm',
        packageType: 'Parcel',
        declaredValue: 'USD 1,200.00'
      },
      timeline: [
        {
          city: 'Cairo',
          status: 'Picked Up',
          date: '2024-01-05',
          time: '10:00',
          description: 'Package collected from sender'
        },
        {
          city: 'Cairo',
          status: 'In Transit',
          date: '2024-01-05',
          time: '15:00',
          description: 'Departed from origin facility'
        },
        {
          city: 'Cairo',
          status: 'In Transit',
          date: '2024-01-10',
          time: '08:30',
          description: 'Arrived at sorting facility'
        },
        {
          city: 'Cairo',
          status: 'Out for Delivery',
          date: '2024-01-14',
          time: '09:00',
          description: 'Out for delivery to recipient'
        },
        {
          city: 'Cairo',
          status: 'Delivered',
          date: '2024-01-14',
          time: '10:20',
          description: 'Delivered to recipient'
        }
      ],
      estimatedDelivery: '2024-01-14'
    },
    'TEST001': {
      awb: 'TEST001',
      status: 'In Transit',
      currentCity: 'Jeddah',
      lastUpdated: '2024-01-15 18:00:00',
      sender: {
        name: 'Test Sender',
        address: 'Test Address 123',
        city: 'Jeddah',
        country: 'Saudi Arabia',
        phone: '+966 50 111 2222'
      },
      receiver: {
        name: 'Test Receiver',
        address: 'Test Address 456',
        city: 'Riyadh',
        country: 'Saudi Arabia',
        phone: '+966 50 333 4444'
      },
      shipmentInfo: {
        weight: '5.0 kg',
        dimensions: '30cm x 25cm x 20cm',
        packageType: 'Parcel',
        declaredValue: 'USD 500.00'
      },
      timeline: [
        {
          city: 'Jeddah',
          status: 'Picked Up',
          date: '2024-01-12',
          time: '10:00',
          description: 'Package collected from sender'
        },
        {
          city: 'Jeddah',
          status: 'In Transit',
          date: '2024-01-15',
          time: '18:00',
          description: 'In transit to destination'
        }
      ],
      estimatedDelivery: '2024-01-18'
    }
  };

  // Mock user shipments mapping (for dashboard)
  private userShipments: { [userId: string]: string[] } = {
    '1': ['AWB123456789', 'AWB987654321'], // user@bagdja.com
    '2': ['AWB555666777', 'AWB123456789', 'TEST001'], // admin@bagdja.com
    '3': ['TEST001', 'AWB987654321'] // demo@bagdja.com
  };

  /**
   * Track shipment by AWB number (Public view - limited data)
   * Simulates API call with delay
   */
  trackShipment(awb: string): Observable<TrackingResult | null> {
    // Simulate network delay
    const result = this.mockTrackingData[awb.toUpperCase()] || null;
    return of(result).pipe(delay(800));
  }

  /**
   * Get full shipment detail (Authenticated view - complete data)
   * Returns full shipment information including sender/receiver details
   */
  getShipmentDetail(awb: string): Observable<ShipmentDetail | null> {
    const result = this.mockShipmentDetails[awb.toUpperCase()] || null;
    return of(result).pipe(delay(800));
  }

  /**
   * Get user's shipments list (for dashboard)
   * Returns list of shipments linked to the authenticated user
   */
  getUserShipments(userId: string): Observable<ShipmentListItem[]> {
    const awbList = this.userShipments[userId] || [];
    
    const shipments: ShipmentListItem[] = awbList.map(awb => {
      const detail = this.mockShipmentDetails[awb.toUpperCase()];
      if (detail) {
        return {
          awb: detail.awb,
          status: detail.status,
          origin: `${detail.sender.city}, ${detail.sender.country}`,
          destination: `${detail.receiver.city}, ${detail.receiver.country}`,
          eta: detail.estimatedDelivery,
          lastUpdated: detail.lastUpdated
        };
      }
      return null as any;
    }).filter(item => item !== null);

    return of(shipments).pipe(delay(600));
  }

  /**
   * Get all available mock AWB numbers for testing
   */
  getAvailableAWB(): string[] {
    return Object.keys(this.mockTrackingData);
  }
}
