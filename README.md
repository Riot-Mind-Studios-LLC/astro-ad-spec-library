# Astro Starter

A minimal Astro + Tailwind CSS template for starting new sites.

## What's in it

- Astro 7
- Tailwind CSS 4
- TypeScript (strict mode)
- `BaseLayout` (nav, main, footer) and `BaseHead` (everything in `<head>`)
- Site name and default description in one file, `src/data/siteData.ts`
- `@/` import alias for `src/`
- Home, About and 404 pages
- Base styles for common HTML elements

Requires Node 22.23.4 or higher.

## Project structure

```text
/
├── public/               Files served as-is, such as favicons
├── src/
│   ├── assets/           Images imported into pages and components
│   ├── components/ui/    Nav.astro, Footer.astro
│   ├── data/             siteData.ts, site name and default description
│   ├── layouts/          BaseLayout.astro (page shell), BaseHead.astro (<head>)
│   ├── pages/            Each file becomes a URL
│   └── styles/           global.css, Tailwind and base styles
├── astro.config.mjs
├── package.json
└── tsconfig.json
```

## Starting a new project

1. Duplicate this folder without `node_modules`, `dist` or `.astro`, then rename it.
2. Run `npm install`.
3. Update the following:
   - `package.json`: change `name`
   - `src/data/siteData.ts`: set the site `name` (shown after every page title) and default `description`
   - `src/pages/`: replace the placeholder content and each page's `description`
   - `src/components/ui/Nav.astro`: update the links
   - `src/components/ui/Footer.astro`: update the text
   - `public/`: add `favicon.svg` and `favicon.ico`, then uncomment the two icon links in `BaseHead.astro`
   - `README.md`: rewrite it for the new project
4. Run `npm run dev` and open the URL shown in the terminal.

## Adding a page

Create a file in `src/pages`. For example, `contact.astro` becomes `/contact`:

```astro
---
import BaseLayout from "@/layouts/BaseLayout.astro";
---

<BaseLayout title="Contact" description="How to get in touch.">
  <h1>Contact</h1>
</BaseLayout>
```

Then add the link to `Nav.astro`. Every page needs a `title`. `description` is optional and falls back to the site default.

## Layouts and the head

- Pages use `BaseLayout`, which loads `BaseHead`, `Nav`, the page content and `Footer`.
- `title` is required on every page. The browser tab shows `Title | Site Name`.
- `description` is optional. Pages without one use `siteData.description`.
- Add anything that belongs in `<head>` (fonts, social preview tags, analytics) to `BaseHead.astro`.
- A second layout (for example a blog post layout) should also use `<BaseHead {...Astro.props} />`, so the head stays in one place.

Commented out in `BaseHead.astro`, ready to switch on:

- **Favicons**: add the files to `public/` first.
- **Sitemap link**: run `npx astro add sitemap` and set `site: "https://yourdomain.com"` in `astro.config.mjs` first.

### Optional: adding view transitions

Not included by default. To add animated page-to-page navigation to a project, choose one:

**Option A: browser-native (CSS only).** Add this to `src/styles/global.css`:

```css
@view-transition {
  navigation: auto;
}
```

Pages still load normally and scripts run as usual. Supported in Chrome, Edge and Safari; other browsers just navigate without the animation.

**Option B: Astro's `ClientRouter`.** Add it to `BaseHead.astro`:

```astro
---
import { ClientRouter } from "astro:transitions";
---

<head>
  ...
  <ClientRouter />
</head>
```

This adds `transition:persist`, lifecycle events and `navigate()`, but pages no longer fully reload, so page scripts run only once. Re-run them on the `astro:page-load` event.

## The `@/` alias

`@/` always means `src/`, at any folder depth:

```astro
import BaseLayout from "@/layouts/BaseLayout.astro";
import Nav from "@/components/ui/Nav.astro";
```

It's set in `tsconfig.json` under `compilerOptions.paths`. Relative paths (`../`) still work.

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `npm install`             | Installs dependencies                            |
| `npm run dev`             | Starts local dev server at `localhost:4321`      |
| `npm run build`           | Build your production site to `./dist/`          |
| `npm run preview`         | Preview your build locally, before deploying     |
| `npm run astro ...`       | Run CLI commands like `astro add`, `astro check` |
| `npm run astro -- --help` | Get help using the Astro CLI                     |

## Adding React

React isn't included. Add it only when a project needs it:

```sh
npx astro add react
```

## 👀 Want to learn more?

Feel free to check [our documentation](https://docs.astro.build) or jump into our [Discord server](https://astro.build/chat).
