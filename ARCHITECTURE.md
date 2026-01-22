# Architecture Overview

## Project Structure

```
bagdja-tracking-frontend/
├── src/
│   ├── app/
│   │   ├── core/
│   │   │   └── services/
│   │   │       ├── language.service.ts      # Manages language state
│   │   │       ├── direction.service.ts     # Manages RTL/LTR direction
│   │   │       └── tracking.service.ts      # Mock tracking API service
│   │   ├── shared/
│   │   │   └── components/
│   │   │       ├── header/                 # Header with language switcher
│   │   │       ├── footer/                 # Footer component
│   │   │       └── tracking-result/         # Reusable tracking result display
│   │   ├── features/
│   │   │   ├── home/                       # Home page with tracking form
│   │   │   └── auth/
│   │   │       ├── login/                  # Login page (placeholder)
│   │   │       └── register/               # Register page (placeholder)
│   │   ├── app.component.ts                # Root component
│   │   └── app.routes.ts                   # Route configuration
│   ├── assets/
│   │   └── i18n/
│   │       ├── en.json                     # English translations
│   │       └── ar.json                     # Arabic translations
│   ├── styles.scss                         # Global styles with RTL support
│   ├── index.html
│   └── main.ts                             # Application bootstrap
└── package.json
```

## Key Components

### 1. LanguageService (`core/services/language.service.ts`)
- Manages current language state (en/ar)
- Persists language preference to localStorage
- Provides Observable for language changes
- Methods: `getCurrentLanguage()`, `setLanguage()`, `toggleLanguage()`

### 2. DirectionService (`core/services/direction.service.ts`)
- Automatically updates document direction based on language
- Sets `dir` attribute on HTML element
- Provides Observable for direction changes
- Uses Angular Renderer2 for safe DOM manipulation

### 3. TrackingService (`core/services/tracking.service.ts`)
- Provides mock tracking data
- Simulates API calls with delay
- Returns Observable<TrackingResult | null>
- Mock AWB numbers: AWB123456789, AWB987654321, AWB555666777, TEST001

### 4. HeaderComponent (`shared/components/header/`)
- Displays logo
- Language switcher button (EN/AR toggle)
- Login/Register buttons (UI only, routes to placeholder pages)
- Fully responsive with RTL support

### 5. FooterComponent (`shared/components/footer/`)
- About Us section
- Services links
- Contact information
- Copyright notice
- RTL-aware layout

### 6. HomeComponent (`features/home/`)
- Hero section with gradient background
- AWB input form
- Integrates TrackingResultComponent
- Handles loading, error, and success states
- Reset search functionality

### 7. TrackingResultComponent (`shared/components/tracking-result/`)
- Reusable component for displaying tracking information
- Shows: Status, Current City, Last Updated
- Status badges with color coding
- Loading spinner and error states
- No sender/receiver data (as per requirements)

## Internationalization (i18n)

### Implementation
- Uses `@ngx-translate/core` for translations
- Translation files in `assets/i18n/`
- Dynamic language switching without page reload
- Language preference persisted in localStorage

### Translation Keys Structure
```
HEADER.*      - Header translations
FOOTER.*      - Footer translations
HOME.*        - Home page translations
TRACKING.*    - Tracking result translations
AUTH.*        - Authentication page translations
```

## RTL/LTR Support

### Structural RTL Implementation
1. **DirectionService** automatically sets `dir` attribute on `<html>` element
2. **CSS Logical Properties** used throughout:
   - `margin-inline-start/end` instead of `margin-left/right`
   - `padding-inline-start/end` instead of `padding-left/right`
   - `text-align: start/end` instead of `left/right`

3. **Flexbox Direction**:
   - `flex-direction: row-reverse` for RTL layouts
   - Components adapt using `[dir="rtl"]` selectors

4. **Layout Adaptation**:
   - Header navigation flips
   - Form inputs align correctly
   - Icons and buttons position properly

## Styling Approach

### SCSS Architecture
- Global styles in `styles.scss`
- Component-scoped styles
- CSS logical properties for RTL
- Responsive design with mobile-first approach
- Utility classes for common patterns

### Design System
- Primary Color: `#3498db` (Blue)
- Secondary Colors: `#2c3e50` (Dark), `#ecf0f1` (Light)
- Typography: System font stack
- Spacing: Consistent rem-based spacing
- Border Radius: 4px, 8px, 12px

## Routing

### Routes
- `/` - Home page (tracking)
- `/login` - Login page (placeholder)
- `/register` - Register page (placeholder)
- `**` - Redirects to home

### Lazy Loading
- Auth pages use lazy loading with `loadComponent()`
- Reduces initial bundle size

## Mock Data

### Available Test AWB Numbers
- `AWB123456789` - In Transit (Dubai)
- `AWB987654321` - Out for Delivery (Riyadh)
- `AWB555666777` - Delivered (Cairo)
- `TEST001` - In Transit (Jeddah)

## Development

### Running the Application
```bash
npm install
npm start
```

### Building for Production
```bash
npm run build
```

### Key Dependencies
- Angular 18
- @ngx-translate/core ^15.0.0
- @ngx-translate/http-loader ^8.0.0
- RxJS ~7.8.0

## Extension Points

### Adding Real Backend
1. Update `TrackingService` to make HTTP calls
2. Replace mock data with API endpoints
3. Add error handling and retry logic

### Adding More Languages
1. Create new translation file in `assets/i18n/`
2. Update `Language` type in `LanguageService`
3. Add language option to switcher

### Adding Authentication
1. Implement login/register components
2. Add auth guards
3. Integrate with backend API
4. Add user state management

## Best Practices Implemented

1. **Standalone Components** - All components are standalone for better tree-shaking
2. **Service-based Architecture** - Separation of concerns
3. **Reactive Programming** - RxJS Observables for state management
4. **Type Safety** - Full TypeScript with strict mode
5. **Accessibility** - ARIA labels, semantic HTML
6. **Responsive Design** - Mobile-first approach
7. **Performance** - Lazy loading, optimized bundle size
