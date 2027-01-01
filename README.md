# Gracias Claude — Portfolio

The original portfolio remains at `/`. The header’s **V2** link opens the redesigned portfolio at `/v2`, with individual share links under `/v2/projects/`. Project screenshots open their live sites. V2 follows your system’s light or dark mode until you choose a theme with the header button. The original `/about`, `/resume`, and resume PDF URLs still work.

## Develop and verify

Use Node from `.tool-versions` and pnpm from `package.json`.

```sh
corepack enable
pnpm install --frozen-lockfile
pnpm dev
```

```sh
pnpm typecheck
pnpm build
pnpm exec playwright install chromium
pnpm test:e2e
```

The browser tests run against the production build. Use `docker compose up --build` to try the Fly container at `http://localhost:8080/v2`; `/healthz` is the health endpoint.

## Deploy to Fly.io

The existing app is `portfolio-website-9-paiq`. To deploy from a reviewed checkout:

```sh
flyctl auth login
flyctl deploy --remote-only
```

To enable the GitHub deployment workflow, create an app-scoped deploy token and store it as `FLY_API_TOKEN` in the GitHub `Production` environment. Refresh it before expiry:

```sh
(
  set -eu
  token=$(flyctl tokens create deploy -a portfolio-website-9-paiq -x 720h)
  test -n "$token"
  printf '%s' "$token" | gh secret set FLY_API_TOKEN --env Production --repo graciasc/portfolio-website
)
```

The workflow deploys from `main` only after checks pass on that commit. If the old Fly GitHub integration is still active, use one deployment mechanism to avoid duplicate releases.

Vercel’s automatic Git deployments are disabled in `vercel.json`. Pull requests are verified by GitHub Actions; production runs on Fly.io.
