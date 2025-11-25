# Getting Started with Herta UI

## Prerequisites

- **Node.js:** >= 20.0.0
- **pnpm:** >= 9.0.0
- **Backend API:** (Optional) Herta Puppet API running on `http://localhost:8080`

## Installation

```bash
# Install dependencies
pnpm install
```

## Development

### Start Development Server

```bash
# Start the development server
pnpm dev
```

The application will be available at: **http://localhost:8000**

### Start with Backend API

1. Ensure the Herta Puppet backend is running on `http://localhost:8080`
2. Verify the API is healthy: `http://localhost:8080/health`
3. Start the frontend: `pnpm dev`
4. Navigate to "Master Contexts" to see real data

## Available Scripts

```bash
# Development
pnpm dev              # Start development server
pnpm start            # Alias for dev

# Build
pnpm build            # Build for production
pnpm preview          # Preview production build

# Code Quality
pnpm lint             # Run linters (Biome)
pnpm tsc              # TypeScript type checking

# Testing
pnpm test             # Run tests
pnpm test:coverage    # Run tests with coverage
```

## Project Structure

```
herta-ui/
├── config/                    # UmiJS configuration
│   ├── routes.ts             # Route definitions
│   └── defaultSettings.ts    # Layout settings
├── docs/                      # Documentation
│   ├── API_REFERENCE.md      # Backend API documentation
│   ├── REFACTORING_SUMMARY.md # Recent refactoring details
│   └── GETTING_STARTED.md    # This file
├── src/
│   ├── app.tsx               # App configuration & theme
│   ├── components/           # Reusable components
│   │   ├── HertaCard/       # Custom Card wrapper
│   │   ├── StatCard/        # Statistics display card
│   │   ├── StatusBadge/     # Status indicator badges
│   │   └── ...
│   ├── pages/                # Page components
│   │   ├── Dashboard/       # Main dashboard
│   │   ├── Contexts/        # Master Contexts (read-only)
│   │   └── ...
│   ├── services/             # API service layer
│   │   └── contexts.ts      # Master Context API calls
│   ├── themes/               # Theme configuration
│   │   └── herta-theme.ts   # Ant Design theme
│   └── locales/              # i18n translations
├── package.json
└── README.md
```

## Key Features

### 1. Dashboard
- **Route:** `/dashboard`
- **Features:**
  - Hero section with greeting
  - System overview statistics
  - Recent activity timeline
  - Quick action buttons

### 2. Master Contexts (Read-Only)
- **Route:** `/contexts`
- **Features:**
  - View Goals, Constraints, Preferences, and Focus areas
  - Tab-based navigation
  - Priority indicators
  - Metadata display
  - API health monitoring
- **Note:** This is a read-only interface. Use the API directly for CRUD operations.

### 3. Puppet Management
- **Route:** `/puppets/management`
- **Features:** (To be integrated with API)

## Theme Customization

The app uses Ant Design with a custom "Herta" theme:

```typescript
// src/themes/herta-theme.ts
export const hertaTheme: ThemeConfig = {
  token: {
    colorPrimary: '#7c3aed',  // Herta Purple
    colorSuccess: '#10b981',  // Green
    colorWarning: '#f59e0b',  // Amber
    // ... more tokens
  },
  components: {
    // Component-specific overrides
  }
};
```

## API Integration

### Base URL Configuration

By default, the API base URL is set to `http://localhost:8080`. To change it:

1. Create a `.env` file in the project root:
```env
API_BASE_URL=http://your-api-server:port
```

2. Or modify directly in `src/services/contexts.ts`:
```typescript
const API_BASE_URL = process.env.API_BASE_URL || 'http://localhost:8080';
```

### API Documentation

Backend API documentation is available at:
- **Swagger UI:** http://localhost:8080/swagger/index.html
- **Health Check:** http://localhost:8080/health

See [API_REFERENCE.md](/docs/API_REFERENCE.md) for detailed endpoint documentation.

## Troubleshooting

### Port Already in Use

If port 8000 is already in use:

```bash
# Start on a different port
PORT=3000 pnpm dev
```

### Cannot Connect to API

Check if the backend is running:

```bash
curl http://localhost:8080/health
```

Expected response:
```json
{
  "success": true,
  "message": "Service is healthy",
  "data": {
    "service": "herta-puppet",
    "version": "1.0.0"
  },
  "timestamp": "2025-11-25T10:30:00Z"
}
```

### TypeScript Errors

Some TypeScript errors in generated files (`.umi/`) are expected and can be ignored. To check only your code:

```bash
pnpm tsc --noEmit
```

### Build Errors

Clear the build cache:

```bash
rm -rf .umi
rm -rf dist
pnpm install
pnpm dev
```

## Development Guidelines

### Component Development

1. **Use Ant Design Components:** Always prefer Ant Design components over custom HTML
2. **Leverage Theme Tokens:** Use `createStyles(({ token }) => ...)` for styling
3. **TypeScript First:** All new code should be fully typed

### Code Style

```bash
# Format and lint code
pnpm biome:lint

# Auto-fix issues
pnpm biome:lint --write
```

### Adding a New Page

1. Create page component in `src/pages/YourPage/index.tsx`
2. Add route in `config/routes.ts`:
```typescript
{
  path: '/your-page',
  name: 'yourPage',
  icon: 'icon-name',
  component: './YourPage',
}
```
3. Add menu translation in `src/locales/en-US/menu.ts`:
```typescript
'menu.yourPage': 'Your Page',
```

## Production Build

```bash
# Build for production
pnpm build

# Preview production build
pnpm preview

# Deploy (configure your deployment method)
pnpm deploy
```

Build output will be in the `dist/` directory.

## Support

- **Documentation:** See `/docs` folder
- **Issues:** Report issues in the project repository
- **API Docs:** http://localhost:8080/swagger/index.html

---

Happy coding! 🚀
