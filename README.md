# Bagdja Tracking Frontend

A production-ready Angular application for multilingual logistics and shipment tracking.

## Features

- 🌍 **Multilingual Support**: English (en) and Arabic (ar) with dynamic language switching
- 🔄 **RTL/LTR Support**: Full structural RTL support for Arabic language
- 📦 **Shipment Tracking**: Public tracking interface with mock API data
- 🎨 **Modern UI**: Clean, responsive design with SCSS styling
- 🏗️ **Scalable Architecture**: Component-based architecture ready for extension

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

```bash
npm install
```

### Development Server

```bash
npm start
```

Navigate to `http://localhost:4200/`

### Build

```bash
npm run build
```

## Project Structure

```
src/
├── app/
│   ├── core/
│   │   ├── services/
│   │   │   ├── language.service.ts
│   │   │   ├── direction.service.ts
│   │   │   └── tracking.service.ts
│   ├── shared/
│   │   ├── components/
│   │   │   ├── header/
│   │   │   ├── footer/
│   │   │   └── tracking-result/
│   ├── features/
│   │   └── home/
│   ├── app.component.ts
│   └── app.module.ts
├── assets/
│   └── i18n/
│       ├── en.json
│       └── ar.json
└── styles.scss
```

## Key Features

### Internationalization

The app uses `@ngx-translate` for internationalization with support for:
- Dynamic language switching
- RTL/LTR direction management
- Structural layout adaptation

### Services

- **LanguageService**: Manages current language state
- **DirectionService**: Handles document direction (LTR/RTL)
- **TrackingService**: Provides mock tracking data

## Technologies

- Angular 18
- ngx-translate
- SCSS
- RxJS
- TypeScript
