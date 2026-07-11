# Playwright QA Examples

Public Playwright examples by **[Md Masfiqur Rahman](https://www.masfiqur.com)** — Top-Rated Senior QA Engineer.

These demos show practical patterns I use in real QA work:

- UI smoke checks
- Critical user flows
- API status + payload validation

> Uses only **public demo apps/APIs** (no private client data or credentials).

## What's included

| Spec | What it demonstrates |
|------|----------------------|
| `tests/ui-smoke.spec.ts` | Page load, visibility assertions, todo create/complete |
| `tests/form-interaction.spec.ts` | Multi-step UI interaction + filter state |
| `tests/api-checks.spec.ts` | GET/POST API checks with Playwright `request` |

## Run locally

```bash
npm install
npx playwright install chromium
npm test
```

Useful scripts:

```bash
npm run test:headed   # watch the browser
npm run test:ui       # Playwright UI mode
npm run report        # open HTML report after a run
```

## Stack

- [Playwright Test](https://playwright.dev)
- TypeScript
- Chromium (CI-friendly)

## About me

- Portfolio: [masfiqur.com](https://www.masfiqur.com)
- LinkedIn: [linkedin.com/in/masfique](https://www.linkedin.com/in/masfique/)
- Upwork: [upwork.com/freelancers/masfique](https://www.upwork.com/freelancers/masfique)

14+ years in software QA — manual testing, Playwright automation, mobile, API, SaaS, and AI product testing.

## License

MIT
