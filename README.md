# Gabriel Matias — Portfolio
A recruiter-facing portfolio for Gabriel Matias, built in Next.js and TypeScript. It preserves the original routes and renders static HTML at build time. Featured cases are curated in `src/content/profile.ts`; public Frontend, Backend and Mobile projects and thumbnails are in `src/content/gallery.json` and `public/projects/`. The downloadable résumé is the approved public copy in `public/Gabriel-Matias-Resume.pdf`. The home illustration restores the original asset through a short optimized animation, with a static poster for reduced-motion settings. The site does not need a GitHub token, live API, analytics, or other environment secrets. The portrait is sourced from Gabriel’s public GitHub avatar and served locally.

## Development
Use Node 20.19+ (Node 22 recommended).
```sh
npm ci
npm run dev
npm run typecheck
npm run build
npx playwright install chromium
npm test
npm audit
```

Projects are labeled by access: public source code, internal professional case study, or ongoing research. Do not add private client names, unapproved code links, or unpublished experiment artifacts. Edit experience, education and project descriptions in the central content file.

## Deployment
The existing Vercel project should continue to track this repository. Use **Next.js** framework settings with no stale custom build/output overrides; the build emits static routes in `out/`. Branch deployments can be verified before production. Test the direct URLs `/projects/`, `/aboutMe/`, `/technologiesPage/` and `/contact/` after deploy. Disable, and consider revoking, any legacy GitHub token created only for this site after confirming it is unused.
