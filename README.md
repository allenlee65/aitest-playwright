# AutomationExercise E2E

End-to-end automation framework for https://automationexercise.com

- UI: Playwright + TypeScript (POM + business flows)
- API: Playwright APIRequestContext + JSON Schema validation (Ajv)
- Reporting: Allure + Playwright HTML
- CI: GitHub Actions
- Perf (optional): k6 smoke

## Quick Start

- npm ci
- npm run test:ui
- npm run test:api
- npm run report:html
- npm run report:allure:open

## Environment

- BASE_URL defaults to https://automationexercise.com
- Unique email factory to avoid clashes

## Tags

- @smoke for PR fast feedback
- @regression for extended suites

## CI

- See .github/workflows/ci.yml
