# Quick Start Guide

## Installation

1. Navigate to the project directory:
```bash
cd bagdja-tracking-frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open your browser and navigate to:
```
http://localhost:4200
```

## Testing the Application

### Language Switching
- Click the language switcher button in the header (EN/AR)
- Observe the entire UI switching between English and Arabic
- Notice the layout direction changes (LTR ↔ RTL)
- Language preference is saved in localStorage

### Tracking a Shipment
Try these test AWB numbers:
- `AWB123456789` - Shows "In Transit" status
- `AWB987654321` - Shows "Out for Delivery" status
- `AWB555666777` - Shows "Delivered" status
- `TEST001` - Shows "In Transit" status
- Any other value - Shows "Shipment not found" error

### Features to Test
1. **Home Page**: Enter AWB and track shipment
2. **Language Switcher**: Toggle between English and Arabic
3. **RTL Layout**: Switch to Arabic and verify layout flips correctly
4. **Responsive Design**: Resize browser to test mobile layout
5. **Error Handling**: Enter invalid AWB to see error message
6. **Loading State**: Observe loading spinner during tracking

## Project Structure Overview

```
src/
├── app/
│   ├── core/services/        # Core services (Language, Direction, Tracking)
│   ├── shared/components/    # Reusable components (Header, Footer, TrackingResult)
│   ├── features/             # Feature modules (Home, Auth)
│   └── app.component.ts      # Root component
├── assets/i18n/              # Translation files
└── styles.scss               # Global styles
```

## Key Features

✅ **Multilingual Support**: English and Arabic with dynamic switching
✅ **RTL/LTR Support**: Full structural RTL layout for Arabic
✅ **Mock API**: No backend required, uses mock data
✅ **Responsive Design**: Works on all screen sizes
✅ **Clean Architecture**: Component-based, scalable structure
✅ **Type Safety**: Full TypeScript with strict mode

## Next Steps

1. **Connect Real Backend**: Update `TrackingService` to use real API
2. **Add Authentication**: Implement login/register functionality
3. **Add More Languages**: Extend i18n support
4. **Add Unit Tests**: Write tests for components and services
5. **Add E2E Tests**: Implement end-to-end testing

## Troubleshooting

### Port Already in Use
If port 4200 is busy, use:
```bash
ng serve --port 4201
```

### Build Errors
Clear cache and reinstall:
```bash
rm -rf node_modules package-lock.json
npm install
```

### Translation Not Loading
Ensure translation files exist in `src/assets/i18n/`:
- `en.json`
- `ar.json`
