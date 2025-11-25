# 🤖 Herta Puppet System - UI

> *"Are the puppets not 'me' as well?"* - The Herta

Enterprise-grade productivity dashboard inspired by **The Herta** from Honkai: Star Rail. Built with UmiJS 4, Ant Design Pro, and a custom design system featuring Herta's signature purple aesthetic.

---

## ✨ Features

- 🎨 **Custom Design System** - Comprehensive design tokens with Herta's purple/blue color palette
- 🔐 **Mock Login** - Beautiful authentication page with three demo accounts
- 🚀 **Fast Development** - Powered by Mako (Rust-based bundler)
- 📱 **Responsive Design** - Works seamlessly on desktop and mobile
- 🎯 **Type Safe** - Full TypeScript support
- 🌈 **Modern UI** - Glass morphism, smooth animations, and gradient backgrounds
- 🔧 **Production Ready** - Built on proven enterprise stack

---

## 🚀 Quick Start

```bash
# Install dependencies
pnpm install

# Start development server
pnpm run dev

# Open http://localhost:8002 in your browser
```

### Login Credentials

| Username | Password    | Role          |
|----------|-------------|---------------|
| admin    | herta123    | Administrator |
| puppet   | puppet123   | Puppet Mode   |
| herta    | genius123   | Genius Access |

---

## 🎨 Design Philosophy

The UI embodies The Herta's character traits:

- **Purple (#7c3aed)** - Genius Society status, intelligence, mystique
- **Deep Space Blue** - Herta Space Station cosmic environment
- **Gold Accents** - Genius Society prestige and importance
- **Clean Minimalism** - Scientific precision and efficiency

### Puppet System States

| Color  | State       | Meaning                    |
|--------|-------------|----------------------------|
| Purple | Active      | Direct control mode        |
| Indigo | Autonomous  | Self-operating mode        |
| Gray   | Offline     | Inactive/disconnected      |
| Gold   | VIP         | High priority status       |

---

## 📦 Tech Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| React | 19.2.0 | UI framework |
| UmiJS | 4.6.0 | Enterprise React framework |
| Ant Design | 5.29.1 | Component library |
| Ant Design Pro | 2.8.9 | Advanced components |
| TypeScript | 5.6.3 | Type safety |
| Mako | 0.11.10 | Rust-based bundler |
| pnpm | 10.23.0 | Package manager |

---

## 📁 Project Structure

```
herta-ui/
├── src/
│   ├── themes/              # Design system
│   │   ├── herta-tokens.ts  # Design tokens
│   │   └── herta-theme.ts   # Ant Design theme
│   ├── pages/
│   │   ├── user/login/      # Login page
│   │   └── Welcome.tsx      # Dashboard home
│   ├── components/          # Reusable components
│   ├── services/            # API services
│   └── app.tsx              # App configuration
├── config/
│   ├── defaultSettings.ts   # Layout settings
│   └── routes.ts            # Route definitions
├── docs/                    # Documentation
└── public/                  # Static assets
```

---

## 🎯 Design Tokens

### Colors

```typescript
import { HertaDesignTokens } from '@/themes/herta-tokens';

// Primary purple
HertaDesignTokens.color.primary[600]  // #7c3aed

// Secondary blue
HertaDesignTokens.color.secondary[600] // #2563eb

// Genius gold
HertaDesignTokens.color.accent[500]    // #f59e0b
```

### Typography

```typescript
// Font family
HertaDesignTokens.typography.fontFamily.base  // Inter, sans-serif
HertaDesignTokens.typography.fontFamily.mono  // Fira Code, monospace

// Font sizes
HertaDesignTokens.typography.fontSize.base    // 16px
HertaDesignTokens.typography.fontSize['2xl']  // 24px
```

### Spacing

```typescript
// 8-point grid system
HertaDesignTokens.spacing.sm   // 8px
HertaDesignTokens.spacing.md   // 16px
HertaDesignTokens.spacing.lg   // 24px
```

---

## 🛠️ Development

### Available Commands

```bash
# Development
pnpm run dev              # Start dev server
pnpm run start            # Alternative start

# Build
pnpm run build            # Production build
pnpm run preview          # Preview build

# Code Quality
pnpm run lint             # Lint code
pnpm run biome:lint       # Biome linter
pnpm run tsc              # Type check

# Testing
pnpm test                 # Run tests
pnpm run test:coverage    # Coverage report
```

### Development Server

The dev server starts on port 8002 by default:
- **Local:** http://localhost:8002
- **Network:** http://192.168.100.6:8002

Hot Module Replacement (HMR) is enabled for instant updates.

---

## 📚 Documentation

- **[Quick Start Guide](QUICK_START.md)** - Get up and running in 3 steps
- **[Implementation Summary](IMPLEMENTATION_SUMMARY.md)** - Detailed feature breakdown
- **[UmiJS & Ant Design Docs](docs/UmiJS,%20AntD,%20Pro%20Docs.md)** - Framework reference
- **[Architecture](docs/design_architecture/ARCHITECTURE.md)** - System design
- **[Herta Research](docs/design_architecture/HERTA_PUPPET_RESEARCH.md)** - Design inspiration
- **[API Reference](docs/API_REFERENCE.md)** - Backend API docs

---

## 🎨 Screenshots

### Login Page
- Gradient purple-to-blue background
- Floating robot icon animation
- Glass morphism login card
- Mock credentials displayed
- Beautiful typography and spacing

### Dashboard (After Login)
- Herta-themed purple sidebar
- Clean white content area
- Professional header with user avatar
- Responsive layout
- Modern card-based design

---

## 🔮 Roadmap

### Phase 1: UI Foundation ✅
- [x] Project setup with UmiJS 4
- [x] Design token system
- [x] Custom Herta theme
- [x] Mock login page
- [x] Layout configuration

### Phase 2: Core Features
- [ ] Dashboard home page
- [ ] Context management UI
- [ ] Project tracking interface
- [ ] Task management system
- [ ] Settings page

### Phase 3: Backend Integration
- [ ] API integration
- [ ] Real authentication
- [ ] WebSocket connection
- [ ] Data persistence
- [ ] Real-time updates

### Phase 4: Advanced Features
- [ ] Dark mode toggle
- [ ] Internationalization (i18n)
- [ ] User preferences
- [ ] Notification system
- [ ] Multi-puppet management

---

## 🏗️ Architecture

### Frontend Architecture
```
User Interface (React)
    ↓
UmiJS 4 Framework
    ↓
Ant Design Pro Components
    ↓
Ant Design 6 UI Library
    ↓
Custom Herta Theme
    ↓
Design Token System
```

### Theme Architecture
```
Herta Design Tokens
    ├── Colors (Purple, Blue, Gold)
    ├── Typography (Inter font)
    ├── Spacing (8px grid)
    ├── Shadows & Borders
    └── Animations
        ↓
Ant Design Theme Config
    ├── Token overrides
    └── Component customization
        ↓
ConfigProvider (Global)
```

---

## 🤝 Contributing

This is a personal project, but suggestions are welcome:

1. Review the design tokens in `src/themes/`
2. Check existing components in `src/pages/`
3. Follow TypeScript best practices
4. Use the established color palette
5. Maintain the Herta design aesthetic

---

## 📄 License

Private project - all rights reserved.

---

## 🙏 Credits

### Design Inspiration
- **The Herta** character from Honkai: Star Rail (miHoYo/HoYoverse)
- Genius Society aesthetics
- Herta Space Station environment

### Technology Credits
- [UmiJS](https://umijs.org/) - Enterprise React framework
- [Ant Design](https://ant.design/) - UI component library
- [Ant Design Pro](https://pro.ant.design/) - Enterprise components
- [React](https://react.dev/) - UI framework

---

## 📞 Contact

For questions or issues, please refer to the documentation in the `docs/` folder.

---

<div align="center">

**Built with 💜 by a Genius Society enthusiast**

*Herta Puppet System - Where intelligence meets automation*

</div>
