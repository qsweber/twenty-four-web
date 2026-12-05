# twenty-four-web

Follow the shared best practices:
https://gist.github.com/qsweber/cd2da9c14c344ab010c5503685153163

In short, for this repo:

- A static Next.js site (no backend, no auth). The 24 solver runs in the browser
  (`lib/solver.ts`).
- Environments are `dev` and `prod`: CDK stacks `twenty-four-web-dev` /
  `twenty-four-web-prod`, GitHub environments `dev` / `prod`.
- Pull requests deploy to https://twentyfour-dev.quinnweber.com; merges to `main`
  deploy to https://twentyfour.quinnweber.com.
- The `quinnweber.com` hosted zone and the `*.quinnweber.com` certificate are
  shared: reference them by ID (`cdk/config/*.json`), never create or change them.
- Commits and pull requests carry no attribution to Claude: no
  `Co-Authored-By: Claude` trailer, session link or "Generated with Claude Code" line.
- Before pushing: `npm test`, `npx prettier . --check`, `npx eslint .`,
  `npm run build`, then `npx playwright test` against the build.
