# Monorepo template

A monorepo template for React applications with TypeScript and React Router DOM.

## Features

- **Monorepo** setup with npm workspaces
- **TypeScript** with project references
- **React 19** + React Router DOM
- **Vite** for fast development
- **Tailwind CSS** for styling
- **Modular architecture** with shared packages

## Structure

```
reactfromzero/
├── apps/web/                   # Main React app
├── packages/lib/               # Shared components & utils
├── package.json               # Workspace root
└── tsconfig.base.json         # Shared TypeScript config
```

## Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Adding New Packages

1. Create folder in `packages/my-package/`
2. Add `package.json` with name `@reactfromzero/my-package`
3. Export from `packages/my-package/index.ts`
4. Import: `import { something } from '@reactfromzero/my-package'`

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production

## Tech Stack

- React 19
- TypeScript
- React Router DOM
- Vite
- Tailwind CSS
- npm workspaces

## References

- Managing Typescript packages in monorepos: https://nx.dev/blog/managing-ts-packages-in-monorepos

- Conventional commits specification: https://www.conventionalcommits.org/en/v1.0.0/#examples

## License

MIT