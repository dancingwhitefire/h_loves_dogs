# We Love Dogs 🐾

A dog adoption search app built for the Fetch Frontend take-home exercise, using Next.js and TypeScript.

**Live demo:** https://lovesdogs-three.vercel.app/

## Features

- **Login:** enter a name and email to authenticate with the Fetch API (with client-side validation).
- **Search:** filter dogs by one or more breeds and by minimum and maximum age.
- **Sort:** click the Name, Breed or Age column header to sort ascending, descending, or reset.
- **Pagination:** page through results, choose 10, 25 or 50 per page, or jump straight to a page.
- **Dog details:** click a row to open a modal with a larger photo and details.
- **Best adoption match:** the app sends the current results to `/dogs/match` and marks the best match with a ribbon icon.
- **Polished UI:** gradient header, rounded cards, breed and age badges, loading skeletons, and a responsive layout.

## Tech stack

- [Next.js 14](https://nextjs.org/) (App Router) and React 18
- TypeScript
- Tailwind CSS and [Flowbite React](https://flowbite-react.com/)
- Redux Toolkit and React Redux for auth and dog data
- Axios, React Select, React Toastify, Iconify

## Getting started

Requirements: Node.js 18.17 or later (tested on Node 22) and npm.

```bash
npm install
npm run dev      # http://localhost:3000
```

Other scripts:

```bash
npm run build    # production build
npm run start    # serve the production build
npm run lint     # lint
```

## Project structure

```
src/
  app/                 Next.js routes, layout and global CSS
  components/
    auth/              Login state check
    dashboard/         Search, table, pagination, modal
    validation/        Input validation helpers
  store/               Redux slices (auth, dogs)
  types/               Shared TypeScript types
  utils/               Axios client and Flowbite theme
```

## API notes

The app talks to `https://frontend-take-home-service.fetch.com` with cookie-based auth (`withCredentials`). Dog photos are served from `frontend-take-home.fetch.com`, which is allow-listed in `next.config.mjs`.

The API shaped a few design decisions:

- **Large result sets:** searches return only dog IDs, and the app then fetches the full records for the current page in a second request.
- **Many round trips:** each page needs a search request, a dogs request and a location lookup. Keeping the page size small and showing skeletons keeps this feeling responsive.

## Deployment

The app is deployed on Vercel. Importing the GitHub repo into Vercel works without extra configuration.

GitHub Pages only serves static files, so deploying there needs a static export. In `next.config.mjs`, set `output: "export"`, `images: { unoptimized: true }`, and `basePath: "/<repo-name>"`. Then publish the `out/` folder from a GitHub Actions workflow.
