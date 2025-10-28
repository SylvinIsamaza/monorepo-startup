# Frontend

A modern, scalable frontend application for app management built with Next.js, TypeScript, and Tailwind CSS using Turborepo monorepo architecture.

## 🚀 Quick Start

### Prerequisites

- **Node.js** >= 18.0.0
- **pnpm** >= 8.15.6 (recommended package manager)
- **Git**

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd app-frontend
   ```

2. **Install dependencies**

   ```bash
   pnpm install
   ```

3. **Start development servers**

   ```bash
   pnpm dev
   ```

   This will start:
   - **Web App**: http://localhost:3001
   - **Land Officer App**: http://localhost:3002
   - **Docs**: http://localhost:3000

## 📁 Project Structure

```
app-frontend/
├── apps/
│   ├── docs/           # Documentation site (Next.js)
│   ├── web/   # Land Officer dashboard (Next.js + i18n)
│   └── web/            # Main web application (Next.js)
├── packages/
│   ├── eslint-config/  # Shared ESLint configurations
│   ├── shared/         # Shared utilities and assets
│   ├── tailwind-config/# Shared Tailwind CSS configuration
│   ├── typescript-config/ # Shared TypeScript configurations
│   └── ui/             # Shared React component library
└── package.json        # Root package configuration
```

## 🏗️ Applications

### Web App (`apps/web`)

Main public-facing application for app services.

- **Port**: 3001
- **Features**: Core app functionality

### Land Officer App (`apps/web`)

Dedicated dashboard for land officers with internationalization support.

- **Port**: 3002
- **Features**: Multi-language support, officer-specific tools
- **Languages**: Configurable via next-intl

### Documentation (`apps/docs`)

Project documentation and component showcase.

- **Port**: 3000
- **Features**: Component library documentation

## 📦 Shared Packages

### UI Components (`packages/ui`)

Reusable React components with Tailwind CSS styling.

- **Prefix**: `ui:` (prevents style conflicts)
- **Components**: Cards, navigation, forms, charts, etc.
- **Charts**: Powered by [Apache ECharts](https://echarts.apache.org/en/index.html)
- **Usage**: Import from `@repo/ui` or `@repo/ui/charts`

### Shared Assets (`packages/shared`)

Common assets, utilities, and resources.

- **Assets**: Logos, icons, images
- **Usage**: Import from `@repo/shared`

### Tailwind Config (`packages/tailwind-config`)

Centralized Tailwind CSS configuration with custom design tokens.

- **Colors**: app brand colors, semantic colors
- **Usage**: Extended by all applications

## 🛠️ Development Commands

### Root Level Commands

```bash
# Start all applications in development mode
pnpm dev

# Build all applications and packages
pnpm build

# Run linting across all packages
pnpm lint

# Type checking across all packages
pnpm check-types

# Format code with Prettier
pnpm format
```

### Individual App Commands

```bash
# Work with specific applications
cd apps/web
pnpm dev          # Start web app only
pnpm build        # Build web app
pnpm start        # Start production server

cd apps/web
pnpm dev          # Start land officer app only
```

## 🎨 Styling & Design System

### Tailwind CSS

- **Version**: 4.x
- **Configuration**: Centralized in `packages/tailwind-config`
- **Custom Colors**: app brand palette
- **Prefix**: UI components use `ui:` prefix

### Color Palette

```css
/* Primary Colors */
app-primary-100    /* Main brand blue */
app-primary-120    /* Dark brand blue */

/* Semantic Colors */
primary-{25-950}        /* Blue scale */
danger-{25-950}         /* Red scale */
success-{25-950}        /* Green scale */
warning-{25-950}        /* Orange scale */
```

## 📊 Charts & Data Visualization

Interactive chart components powered by [Apache ECharts](https://echarts.apache.org/en/index.html). for data visualization across applications.

### Available Chart Types

- **LineChart**: Trend lines and time-series data
- **BarChart**: Comparisons and categorical data
- **AreaChart**: Filled area charts for cumulative data
- **PieChart**: Proportional and percentage data
- **BaseChart**: Custom ECharts configurations

### Usage Example

```tsx
import { LineChart, BarChart } from "@repo/ui/charts";

const salesData = {
  xAxis: ["Jan", "Feb", "Mar"],
  series: [{ name: "Sales", data: [100, 120, 150] }],
};

<LineChart data={salesData} title="Monthly Sales" />;
```

### Features

- **Responsive**: Automatic container adaptation
- **Interactive**: Tooltips, legends, hover effects
- **Animated**: Smooth transitions
- **Type-Safe**: Full TypeScript support
- **Client-Side**: Optimized for Next.js SSR

## 🌐 Internationalization (i18n)

The Land Officer app supports multiple languages:

### Setup

1. **Configuration**: `apps/web/i18n.ts`
2. **Messages**: `apps/web/messages/`
3. **Middleware**: Automatic locale detection

### Usage

```tsx
import { useTranslations } from "next-intl";

function Component() {
  const t = useTranslations("namespace");
  return <h1>{t("title")}</h1>;
}
```

## 🔧 Configuration Files

### TypeScript

- **Base**: `packages/typescript-config/base.json`
- **Next.js**: `packages/typescript-config/nextjs.json`
- **Library**: `packages/typescript-config/react-library.json`

### ESLint

- **Base**: `packages/eslint-config/base.js`
- **Next.js**: `packages/eslint-config/next.js`
- **React**: `packages/eslint-config/react-internal.js`

## 🚀 Deployment

### CI/CD Pipeline

The project includes GitHub Actions for continuous integration:

- **Triggers**: Push/PR to `main` branch
- **Checks**: Type checking, linting, and unit tests
- **Node.js**: Version 20 with pnpm package manager

### Build Commands

```bash
# Build all applications
pnpm build

# Build specific app
cd apps/web
pnpm build

# Build with Turborepo filtering
pnpm build --filter=web
```

### Deployment Options

The monorepo is configured for flexible deployment to various platforms:

#### Manual Deployment

```bash
# Build and start production server
cd apps/web
pnpm build && pnpm start

# Or use Docker (if configured)
docker build -t app-web .
docker run -p 3000:3000 app-web
```

#### Platform-Specific Deployment

- **Vercel**: Add `vercel.json` to app directories with build filtering
- **Netlify**: Configure build commands in dashboard
- **Railway/Fly.io**: Use Dockerfile or build commands
- **AWS/GCP**: Use containerized deployments

### Environment Variables

Create `.env.local` files in each app directory:

```bash
# apps/web/.env.local
NEXT_PUBLIC_API_URL=https://api.example.com

# apps/web/.env.local
NEXT_PUBLIC_API_URL=https://api.example.com
NEXT_PUBLIC_DEFAULT_LOCALE=en
```

## 🤝 Contributing

### Adding New Components

1. **Create component**: `packages/ui/src/new-component.tsx`
2. **Export**: Add to `packages/ui/package.json` exports
3. **Build**: Run `pnpm build` in ui package
4. **Use**: Import in applications

### Adding New Applications

1. **Reference existing apps**: Use `apps/statistic` as starter templates
2. **Create app**: `apps/new-app/` (copy from existing app structure)
3. **Configure**: Add to `turbo.json` tasks
4. **Dependencies**: Add workspace packages (`@repo/ui`, `@repo/shared`, etc.)
5. **Scripts**: Update root `package.json` dev/build commands
6. **Environment**: Create `.env.local` with required variables

### Code Style

- **TypeScript**: Strict mode enabled
- **ESLint**: Zero warnings policy
- **Prettier**: Automatic formatting
- **Tailwind**: Use design system colors

## 📚 Additional Resources

- **Turborepo**: [Documentation](https://turbo.build/repo/docs)
- **Next.js**: [Documentation](https://nextjs.org/docs)
- **Tailwind CSS**: [Documentation](https://tailwindcss.com/docs)
- **Apache ECharts**: [Documentation](https://echarts.apache.org/en/index.html)
- **next-intl**: [Documentation](https://next-intl-docs.vercel.app/)
- **GitHub Actions**: [CI/CD Documentation](https://docs.github.com/en/actions)

## 🐛 Troubleshooting

### Common Issues

**Tailwind styles not working:**

```bash
# Rebuild UI package
cd packages/ui
pnpm build:styles
```

**Type errors:**

```bash
# Check types across all packages
pnpm check-types
```

**Port conflicts:**

```bash
# Kill processes on ports
lsof -ti:3001 | xargs kill -9
lsof -ti:3002 | xargs kill -9
```

**Dependencies out of sync:**

```bash
# Clean and reinstall
rm -rf node_modules
rm pnpm-lock.yaml
pnpm install
```
