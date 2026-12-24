# Next.js template

Next.js (App Router, Turbopack), React, TypeScript, Tailwind CSS 4, shadcn/ui on Base UI, next-intl (English and Russian), light and dark theme.

## Start a new project

Requires Node.js 22 or newer and pnpm.

```bash
pnpm install
pnpm dev
```

Then change:

- `name` in `package.json`
- `Metadata` in `messages/en.json` and `messages/ru.json`
- `allowedDevOrigins` in `next.config.ts`, if you open the dev server from another host
- colours and radius in `src/app/globals.css`

## Commands

| Command          | What it does                       |
| ---------------- | ---------------------------------- |
| `pnpm dev`       | Dev server                         |
| `pnpm build`     | Production build                   |
| `pnpm start`     | Serve the production build         |
| `pnpm typecheck` | Generate route types and run `tsc` |
| `pnpm lint`      | ESLint                             |
| `pnpm format`    | Prettier                           |

## Structure

- `src/app`: routes, layout, server actions, global CSS
- `src/i18n`: locale list and next-intl request config
- `messages`: translations, one file per locale
- `components/ui`: shadcn/ui components
- `components`, `hooks`, `lib`: shared code

The `@/` alias points to the repository root, so app code is `@/src/...` and components are `@/components/...`.

## Add a component

```bash
pnpm exec shadcn add hover-card
```

## Add a language

1. Add the locale and its label in `src/i18n/config.ts`.
2. Add `messages/<locale>.json` with the same keys as `en.json`.

The chosen language is stored in the `locale` cookie, so every page renders per request.

## Versions held back

- TypeScript stays on 6: `eslint-config-next` does not support 7 yet.
- ESLint stays on 9: `eslint-plugin-react`, used by `eslint-config-next`, does not support 10 yet.
