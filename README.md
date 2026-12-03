# Bhuvaneshwari N. — Data Analytics & Microsoft Fabric Portfolio

Personal portfolio website for **Bhuvaneshwari N.** (Data Analyst | Power BI Developer | Microsoft Fabric Analytics Engineer).

## Tech Stack

- **React 19** + **TypeScript**
- **Vite 6**
- **Tailwind CSS v4**
- **Framer Motion**
- **Lucide React**
- **React Router DOM**

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Deploying to Vercel

1. Push this folder to a GitHub repository (or run `npx vercel` from the project root).
2. Vercel auto-detects Vite (`npm run build`, output directory `dist`).
3. `vercel.json` is already configured for SPA client-side routing (`/projects/:slug`).

## Deploying to Netlify

1. Connect the repository in Netlify (or run `npx netlify-cli deploy --prod`).
2. `netlify.toml` is already configured (`command = "npm run build"`, `publish = "dist"`, and `/* -> /index.html` 200 redirect).
