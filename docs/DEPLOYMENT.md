# Deployment Guide — Arnav Bhat Portfolio

## Local Development & Verification
```bash
npm install
npm run dev
```
Open `http://localhost:3000`.

### Quality Gates
```bash
npm run typecheck
npm run lint
npm test
npm run build
npm run test:e2e
```

## Vercel Free Hobby Deployment
This site requires **zero databases, zero API keys, zero authentication servers, and zero paid services**. All routes (`/`, `/projects/knowledge-intelligence-platform`, `/projects/housing-intelligence-platform`, `/projects/deskpilot`, `/sitemap.xml`, `/robots.txt`, `/opengraph-image`) build statically/isomorphically with Next.js App Router.

### Steps
1. Initialize/push this repository to GitHub (recommended repo name: `arnav-bhat-portfolio`).
2. Log into [Vercel](https://vercel.com) on the free Hobby tier and select **Add New Project** → import `arnav-bhat-portfolio`.
3. Keep the default Next.js framework preset (`npm run build`, output `.next`). No environment variables are required.
4. Click **Deploy**.
5. After deployment, update `OWNER.siteUrl` in `content/owner.ts` if your assigned production URL differs from `https://arnav-bhat.vercel.app`, so canonical tags, Open Graph URLs, and `sitemap.xml` match the live origin.
6. To enable a résumé download or public email later, set `OWNER.resumeUrl` (e.g. `"/brand/Arnav_Bhat_Resume.pdf"`) or `OWNER.publicEmail` in `content/owner.ts`.
