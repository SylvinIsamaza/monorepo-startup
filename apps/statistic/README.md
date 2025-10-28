# Land Officer App

A Next.js application for app land management with internationalization support.

## Features

- **Next.js 15** with App Router
- **Internationalization (i18n)** - English and French locales
- **React Query** - Data fetching and caching with @tanstack/react-query
- **TanStack Devtools** - Development debugging tools
- **Tailwind CSS** - Utility-first CSS framework
- **Shared Components** - Reusable hooks and services from @repo/shared
- **TypeScript** - Full type safety

## Development

```bash
# Run development server
pnpm dev

# Build for production
pnpm build

# Run linting
pnpm lint

# Type checking
pnpm check-types
```

## Internationalization

The app supports English (en) and French (fr) locales:

- Access English version: `http://localhost:3002/en`
- Access French version: `http://localhost:3002/fr`

Locale files are located in `public/locales/{locale}/{namespace}.json`

## Shared Code

This app uses shared code from `@repo/shared` package:

- **Hooks**: `useLands`, `useLand`, `useCreateLand`, etc.
- **Services**: `landService` for API calls
- **Types**: TypeScript interfaces for Land data

## API Routes

- `GET /api/lands` - Retrieve all lands
- Mock data is provided for development
