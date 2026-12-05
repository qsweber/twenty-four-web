# Twenty Four

Find every way to make 24 from four numbers using +, −, × and ÷. Live at
[twentyfour.quinnweber.com](https://twentyfour.quinnweber.com).

Built with [Next.js](https://nextjs.org/) as a static export, following
[website-template](https://github.com/qsweber/website-template). There is no
backend: the solver (`lib/solver.ts`) runs entirely in the browser. It was
ported from the Python version that used to live in
[twenty-four-api](https://github.com/qsweber/twenty-four-api).

## Available Scripts

### `npm run dev`

Runs the app in development mode at [http://localhost:3000](http://localhost:3000).

### `npm test`

Runs the solver's unit tests with [Vitest](https://vitest.dev/).

### `npm run build`

Builds the app and exports it as a static site to the `out` folder.

### `npx playwright test`

Runs the browser smoke tests against the static export in `out/` (run
`npm run build` first).

### `npm run lint`

Runs ESLint across the project using the repository's flat config.

## Deployment

AWS CDK (`cdk/`) manages the S3 + CloudFront infrastructure. To work with it locally:

```bash
cd cdk
npm install
npx cdk diff twenty-four-web-dev        # or twenty-four-web-production
npx cdk deploy twenty-four-web-dev
```

CI (`.github/workflows/ci.yml`) runs `cdk deploy`, then syncs the built `out/`
directory to S3 and invalidates the CloudFront distribution. Pull requests
deploy to `dev-twentyfour.quinnweber.com`; pushes to `master` deploy to
`twentyfour.quinnweber.com`.
