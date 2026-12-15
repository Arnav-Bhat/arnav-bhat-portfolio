# Production preview and Vercel

No remote was configured when the local refinement was verified. No branch was pushed and no site was deployed. The application needs no backend, paid integration, account system or custom secret. The two demonstration applications run elsewhere and are ordinary external links.

## Preview a production build

From this repository, use Node 24 and the lockfile. Use `npm ci` for a new checkout only. Run the [verification commands](../README.md#verify) and stop any server sharing the preview port before starting.

```powershell
npm run build
npm run start -- -H 127.0.0.1 -p 3000
```

Open [the local site](http://localhost:3000), visit each case directly and reload it. Check Work, Back, Contact and the display settings on the actual laptop at 100% zoom.

## Deploy after owner approval

1. Review the local history on `refinement/portfolio-final`, including the original project checkpoint, then publish the approved portfolio revision to the intended Git repository. Keep the evidence under `build/` local. Do not upload the owner’s ZIP.
2. In the personal Vercel Hobby account open [New Project](https://vercel.com/new), import the portfolio repository and verify the selected revision. Use the repository root, Next.js preset, Node 24.x, the lockfile install and the default output directory. The build command is `npm run build`. If using a separate production branch, merge the approved revision there before the production deployment.
3. Keep [Vercel system environment variables](https://vercel.com/docs/environment-variables/system-environment-variables) available to the build. The site uses the HTTPS origin from `VERCEL_PROJECT_PRODUCTION_URL` even for a preview. If a specific domain has already been assigned and verified, optionally set `SITE_URL` to its complete HTTPS origin and rebuild. This setting takes precedence. No domain has been reserved or assumed.
4. Choose **Deploy** for the approved revision. Review the build log for the homepage and three static project routes. Open the generated URL and verify the public origin in the canonical tags, social images, Person data, [sitemap](http://localhost:3000/sitemap.xml) and [robots file](http://localhost:3000/robots.txt). Those two links point to the local equivalents. A localhost URL in a remote build means neither origin setting was present at build time. Configure the production origin and redeploy.
5. Open the project pages in a fresh tab. Confirm images, GitHub, LinkedIn, demos, keyboard navigation, Back and reduced motion. Check the real GPU and touch experience. Inspect the [QA limits](QA_REPORT.md) before sharing the URL.

For future changes, build a preview from the candidate revision. Retain the previous working deployment until the public checks pass. If a release regresses, use the previous verified deployment for rollback.
