# Vite setup and SVG visuals

This project uses [Vite](https://vite.dev/) with the React plugin. This page summarizes the local setup and how **SVG** files are stored, referenced in documentation, and loaded in application code.

## Quick start

From the repository root:

| Command | Purpose |
|--------|---------|
| `npm run dev` | Start the Vite dev server (same as `vite`). |
| `npm run build` | Run TypeScript build, then `vite build` for production assets. |
| `npm run preview` | Serve the production build locally. |

Configuration lives in [`vite.config.ts`](../vite.config.ts) at the repo root (not inside `docs/`).

## Visual: development flow

How the dev script connects Vite to the browser:

![Vite dev server: script → Vite → browser](./images/vite-dev-server-flow.svg)

## Visual: how Vite resolves SVG imports

Default behavior for `.svg` files in application source (see [Static Asset Handling](https://vite.dev/guide/assets.html)):

![SVG import modes: URL vs raw string](./images/vite-svg-import-modes.svg)

## Referencing SVG images in Markdown (this folder)

Documentation figures live under [`docs/images/`](./images/) with kebab-case names. From any file in `docs/`, use a **relative** path:

```markdown
![Short description](./images/your-diagram.svg)
```

Examples used on this page:

- ![Vite dev flow](./images/vite-dev-server-flow.svg) — `./images/vite-dev-server-flow.svg`
- ![SVG import modes](./images/vite-svg-import-modes.svg) — `./images/vite-svg-import-modes.svg`

The main documentation index also shows the shared stack diagram: see [`README.md`](./README.md) and [`./images/sample-architecture.svg`](./images/sample-architecture.svg).

### Preview in VS Code / Cursor

If SVG previews are blank in the Markdown preview, adjust preview security so local SVG can load. Step-by-step instructions are in [`README.md`](./README.md#svg-preview-in-vs-code--cursor).

## Using SVG in React + Vite (app source)

Paths below assume files under `src/`, not `docs/images/`.

**Asset URL (default for `.svg`):** use with `<img src={...} />` or CSS `url(...)`.

```tsx
import logoUrl from '../assets/logo.svg'

export function Logo() {
  return <img src={logoUrl} alt="Logo" width={120} height={40} />
}
```

**Explicit URL:** same as default; useful for clarity or docs.

```ts
import logoUrl from '../assets/logo.svg?url'
```

**Raw SVG markup** (e.g. inject into DOM or pass to a sanitizer):

```ts
import svgMarkup from '../assets/icon.svg?raw'
```

**SVG as React components** is not enabled out of the box. Add something like [`vite-plugin-svgr`](https://github.com/vitejs/vite-plugin-react/tree/main/packages/plugin-react-svgr) if you need `import { ReactComponent as Icon } from './icon.svg'`-style imports.

## Related files

| File | Role |
|------|------|
| [`package.json`](../package.json) | `dev`, `build`, `preview` scripts and Vite version. |
| [`vite.config.ts`](../vite.config.ts) | `defineConfig`, `@vitejs/plugin-react`. |
| [`docs/images/`](./images/) | SVG figures for documentation. |
