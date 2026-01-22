# Authentication & Role-Based Access Control Guide

## Overview

This Angular application implements **mock authentication** and **role-based access control (RBAC)** for RFP demonstration purposes. The implementation clearly distinguishes between:

1. **Public View** - Limited shipment data (no sender/receiver information)
2. **Authenticated View** - Full shipment data with complete details

## Architecture

### Components

#### 1. AuthService (`core/services/auth.service.ts`)
- **Purpose**: Manages authentication state and user sessions
- **Features**:
  - Mock login/logout functionality
  - Token storage in localStorage
  - User state management with RxJS Observables
  - Authentication state persistence

**Mock Users** (for testing):
- `user@bagdja.com` / `password123`
- `admin@bagdja.com` / `admin123`
- `demo@bagdja.com` / `demo123`

#### 2. AuthGuard (`core/guards/auth.guard.ts`)
- **Purpose**: Protects routes that require authentication
- **Behavior**:
  - Checks authentication state before route activation
  - Redirects unauthenticated users to login page
  - Stores attempted URL for post-login redirect

#### 3. Login Component (`features/auth/login/`)
- **Purpose**: User authentication interface
- **Features**:
  - Email/password form
  - Loading states
  - Error handling
  - Demo credentials display
  - Redirects to dashboard on success

#### 4. Dashboard Component (`features/dashboard/`)
- **Purpose**: Authenticated user's shipment list
- **Features**:
  - Displays user's shipments
  - Shows: AWB, Status, Origin → Destination, ETA
  - Clickable cards that navigate to detail page
  - Protected route (requires authentication)

#### 5. Shipment Detail Component (`features/shipment-detail/`)
- **Purpose**: Full shipment information for authenticated users
- **Features**:
  - Complete sender/receiver information
  - Shipment details (weight, dimensions, etc.)
  - Journey timeline
  - Protected route (requires authentication)

## Data Access Control

### Public Tracking (Home Page)
- **Route**: `/`
- **Access**: Public (no authentication required)
- **Data Shown**:
  - AWB number
  - Status
  - Current city
  - Last updated time
- **Data Hidden**:
  - Sender name/address
  - Receiver name/address
  - Full shipment details
  - Timeline

### Authenticated Tracking (Dashboard & Detail)
- **Routes**: `/dashboard`, `/shipment/:awb`
- **Access**: Requires authentication
- **Data Shown**:
  - All public data PLUS:
  - Sender complete information
  - Receiver complete information
  - Shipment weight, dimensions, package type
  - Declared value
  - Complete journey timeline
  - Estimated delivery date

## Route Protection

### Public Routes
```typescript
/                    // Home page - public tracking
/login              // Login page
/register           // Register page (placeholder)
```

### Protected Routes
```typescript
/dashboard          // Requires authentication
/shipment/:awb      // Requires authentication
```

### Route Configuration
```typescript
{
  path: 'dashboard',
  loadComponent: () => import('./features/dashboard/dashboard.component').then(m => m.DashboardComponent),
  canActivate: [AuthGuard]  // Protected by AuthGuard
}
```

## User Flow

### 1. Public User Flow
```
Home Page → Enter AWB → View Limited Data
```

### 2. Authenticated User Flow
```
Login → Dashboard → Shipment Detail (Full Data)
```

### 3. Authentication Flow
```
1. User clicks "Login" in header
2. Redirected to /login
3. Enters credentials
4. AuthService validates (mock)
5. Token stored in localStorage
6. Redirected to /dashboard
7. Dashboard loads user's shipments
8. Clicking shipment → /shipment/:awb (full details)
```

## Implementation Details

### Mock Authentication
- **No real backend**: All authentication is simulated
- **Token storage**: Mock tokens stored in localStorage
- **User mapping**: Users mapped to shipments in `TrackingService`
- **State management**: RxJS BehaviorSubject for reactive state

### Data Separation
- **TrackingService** has two methods:
  - `trackShipment()` - Public data (limited)
  - `getShipmentDetail()` - Authenticated data (full)
  - `getUserShipments()` - User's shipment list

### Header Component
- **Dynamic UI**: Shows login/register when not authenticated
- **User menu**: Shows dashboard link and logout when authenticated
- **Reactive**: Updates based on authentication state

## RFP Demonstration Points

### 1. Role-Based Access Control
✅ **Demonstrated**: Different data access based on authentication status
- Public users see limited data
- Authenticated users see full data

### 2. Route Protection
✅ **Demonstrated**: AuthGuard prevents unauthorized access
- Unauthenticated users redirected to login
- Protected routes require valid session

### 3. State Management
✅ **Demonstrated**: Centralized authentication state
- AuthService manages global auth state
- Components react to state changes

### 4. User Experience
✅ **Demonstrated**: Seamless authentication flow
- Login → Dashboard → Detail navigation
- Persistent sessions (localStorage)
- Clear distinction between public/private views

## Testing

### Test Credentials
Use any of these to login:
- Email: `user@bagdja.com`, Password: `password123`
- Email: `admin@bagdja.com`, Password: `admin123`
- Email: `demo@bagdja.com`, Password: `demo123`

### Test Flow
1. Start at home page (public view)
2. Try to access `/dashboard` → Redirected to login
3. Login with credentials
4. View dashboard with user's shipments
5. Click on shipment → See full details
6. Logout → Return to public view

## Production Considerations

⚠️ **Important**: This is a PROTOTYPE implementation.

For production:
1. Replace mock authentication with real backend API
2. Implement JWT token validation
3. Add refresh token mechanism
4. Implement proper error handling
5. Add session timeout
6. Implement password reset flow
7. Add role-based permissions (admin, user, etc.)
8. Add audit logging
9. Implement CSRF protection
10. Add rate limiting

## Files Structure

```
src/app/
├── core/
│   ├── services/
│   │   ├── auth.service.ts          # Authentication service
│   │   └── tracking.service.ts       # Tracking data (public + authenticated)
│   └── guards/
│       └── auth.guard.ts             # Route protection
├── features/
│   ├── auth/
│   │   └── login/                   # Login component
│   ├── dashboard/                   # Dashboard component
│   └── shipment-detail/            # Detail component
└── shared/
    └── components/
        └── header/                  # Header with auth state
```

## Summary

This implementation successfully demonstrates:
- ✅ Mock authentication system
- ✅ Route protection with guards
- ✅ Role-based data access (public vs authenticated)
- ✅ Complete user flow (login → dashboard → detail)
- ✅ State management with RxJS
- ✅ Clear UI distinction between public/private views

The code is production-ready in structure but uses mock data for demonstration purposes in the RFP context.
