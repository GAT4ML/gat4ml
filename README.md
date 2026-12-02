# GAT4ML Website

This is the website for the GAT4ML project. It introduces the project's progress, research directions, publications, team, and contact information. The website is built with React, TypeScript, Vite, and Tailwind CSS.

## Requirements

- Node.js 26 is recommended (Node.js 22.12 or later is required)
- npm (included with Node.js; dependencies are locked by [`package-lock.json`](./package-lock.json))

## Local Development

Run the following commands in the project root:

```bash
npm install
npm run dev
```

The development server listens on port `8443` by default and is available at <http://localhost:8443>.

## Common Commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run build` | Build the production version into `dist/` |
| `npm run preview` | Preview the built website locally |

Before publishing, run:

```bash
npm run build
npm run preview
```

The preview server uses port `8443` by default. If the development server is still running, stop it first or specify another port with the `PORT` environment variable, for example `PORT=4173 npm run preview`.

## Project Structure

```text
src/
  App.tsx       Page composition, navigation, and global layout
  components/
    layout/     Site-wide navigation and footer
    ui/         Shared icons and section headings
  sections/     Page section components
  data/         News, work packages, publications, and team data
  index.css     Global styles, fonts, and Tailwind CSS
  main.tsx      React application entry point
public/         images, and other static assets
index.html      HTML page template
vite.config.ts  Vite, React, and Tailwind CSS configuration
```

## Editing the Website

- Most routine content updates only require editing a file in `src/data/`.
- Page layout, rendering logic, and section-specific text that is not data-driven are in `src/sections/`.
- The page order and enabled sections are in `src/App.tsx`.
- The desktop and mobile navigation links are in `src/components/layout/SiteHeader.tsx`. Keep their labels, section IDs, and href values in sync.
- Site-wide layout components are in `src/components/layout/`; reusable icons and headings are in `src/components/ui/`.
- Global styles and fonts are in `src/index.css`; use Tailwind CSS classes for page-level styling.
- Static files such as images belong in `public/`. Use paths beginning with `/`, such as `/people/new-person.jpg`, when referencing them in React components or data files.

### Quick guide

| Task | Main file or folder |
| --- | --- |
| Add or edit a news item | [`src/data/news.ts`](./src/data/news.ts) |
| Add or edit a team member | [`src/data/team.ts`](./src/data/team.ts) and `public/people/` |
| Update project progress | [`src/data/workPackages.ts`](./src/data/workPackages.ts) |
| Add or edit a publication | [`src/data/publications.ts`](./src/data/publications.ts) |
| Change About Us or Contact copy | The relevant file in [`src/sections/`](./src/sections/) |
| Change page order or enable a section | [`src/App.tsx`](./src/App.tsx) |
| Change navigation labels or anchors | [`src/components/layout/SiteHeader.tsx`](./src/components/layout/SiteHeader.tsx) |
| Add or replace an image or logo | [`public/`](./public/) |
