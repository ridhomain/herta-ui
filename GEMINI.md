# Gemini Agent Development Guide for Herta Puppet System UI

This document provides instructions for the Gemini agent on how to interact with the Herta Puppet System UI codebase.

## 1. Project Overview

This project is an enterprise-grade productivity dashboard inspired by **The Herta** from Honkai: Star Rail. It is built with UmiJS 4, Ant Design Pro, and features a custom design system with Herta's signature purple aesthetic. The goal is to create a modern, responsive, and type-safe UI for enterprise applications.

## 2. Getting Started

To get the project up and running for development, follow these steps:

1.  **Install Dependencies:**
    The project uses `pnpm` as the package manager.

    ```bash
    pnpm install
    ```

2.  **Run Development Server:**
    This command starts the development server without mock data.

    ```bash
    pnpm run dev
    ```

    The application will be available at `http://localhost:8002`.

## 3. Available Scripts

Here are the most common scripts you will use during development.

*   **Development:**
    *   `pnpm run dev`: Starts the development server with hot-reloading.
    *   `pnpm start`: An alternative command to start the development server.

*   **Building:**
    *   `pnpm run build`: Creates a production-ready build in the `dist/` directory.
    *   `pnpm run preview`: Runs a local server to preview the production build.

*   **Testing:**
    *   `pnpm test`: Runs the Jest test suite.
    *   `pnpm run test:coverage`: Generates a test coverage report.

*   **Code Style and Linting:**
    *   `pnpm run lint`: Runs the Biome linter and TypeScript compiler to check for code quality and type errors.
    *   `pnpm run biome:lint`: Runs only the Biome linter.
    *   `pnpm run tsc`: Runs only the TypeScript compiler for type checking.

## 4. Project Structure

Understanding the project structure is key to making changes effectively.

```
herta-ui/
├── src/
│   ├── themes/              # Design system (design tokens, Ant Design theme)
│   │   ├── herta-tokens.ts  # Custom design tokens
│   │   └── herta-theme.ts   # Ant Design theme configuration
│   ├── pages/               # Page components (e.g., login, dashboard)
│   │   ├── user/login/      # Login page implementation
│   │   └── Welcome.tsx      # Main dashboard page after login
│   ├── components/          # Reusable React components
│   ├── services/            # API service definitions and requests
│   └── app.tsx              # Global application configuration
├── config/
│   ├── defaultSettings.ts   # Default layout and theme settings
│   └── routes.ts            # Application route definitions
├── docs/                    # Project documentation
└── public/                  # Static assets (images, icons)
```

## 5. Design System

The project uses a custom design system.

*   **Design Tokens**: Core design values (colors, spacing, typography) are defined in `src/themes/herta-tokens.ts`.
*   **Ant Design Theme**: The Ant Design component library is themed using the tokens in `src/themes/herta-theme.ts`.

When adding or modifying components, please adhere to the established design system. Use the exported tokens from `herta-tokens.ts` instead of hard-coded values.

## 6. Code Style and Conventions

*   **Code Formatting & Linting**: The project uses Biome for formatting and linting. Use `pnpm run lint` to check your changes.
*   **TypeScript**: The project is written in TypeScript. Ensure all new code is type-safe.
*   **Component Structure**: Follow the existing patterns for creating and organizing components.
*   **Commit Messages**: Follow the conventional commit format. A `commit-msg` hook is set up with `commitlint` to enforce this.
