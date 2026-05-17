# Shahid Recovery Service - Next.js Landing Page

A professional, responsive Next.js landing page for Shahid Recovery Service, built with TypeScript, Tailwind CSS, and modern UI components.

## Features

- **Modern Design**: Clean, premium UI with smooth animations and transitions
- **Responsive Layout**: Fully adaptive design for desktop, tablet, and mobile devices
- **Component Library**: Built with Radix UI components for accessibility and consistency
- **Form Validation**: Integrated with React Hook Form and Zod for type-safe forms
- **Dark Mode**: Automatic theme switching using Next-Themes
- **Icon Library**: Lucide React icons for a polished look
- **Performance Optimized**: Built with Vite for fast development and production builds

## Prerequisites

- **Node.js**: 20.10.0 or higher
- **npm** (or **pnpm**): v8.x or higher

## Installation

1. Clone the repository

```bash
git clone <repository-url>
cd shahid-recovery-service
```

2. Install dependencies using pnpm

```bash
pnpm install
```

## Development

To start the development server with hot-reload:

```bash
pnpm dev
```

The server will start at `http://localhost:5173` (or another available port).

## Build

To create a production build:

```bash
pnpm build
```

## Preview

To preview the production build locally:

```bash
pnpm serve
```

## Script Summary

| Script | Command | Description |
|--------|---------|-------------|
| `dev` | `vite --config vite.config.ts --host 0.0.0.0` | Starts development server with host binding |
| `build` | `vite build --config vite.config.ts` | Builds production assets |
| `serve` | `vite preview --config vite.config.ts --host 0.0.0.0` | Previews production build |
| `typecheck` | `tsc -p tsconfig.json --noEmit` | Checks for TypeScript type errors |

## Technology Stack

- **Framework**: [Vite](https://vitejs.dev/) + [React](https://react.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/), [PostCSS](https://postcss.org/)
- **UI Components**: [Radix UI](https://www.radix-ui.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **State Management**: React Context API
- **Routing**: [Wouter](https://wouter.dev/)
- **Forms**: [React Hook Form](https://react-hook-form.com/)
- **Validation**: [Zod](https://zod.dev/)

## License

[MIT](LICENSE)
