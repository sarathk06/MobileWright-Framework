# MobileWright 🚀

> A Playwright-inspired mobile testing framework for Android & iOS — write mobile tests the same way you write web tests.

## What is MobileWright?

MobileWright brings the **Playwright developer experience** to native mobile app testing. If you know Playwright, you already know MobileWright.

- ✅ Same `test` / `expect` API as Playwright
- ✅ Works with Android (APK) and iOS (IPA)
- ✅ `screen.getByText()`, `screen.getByTestId()`, `.tap()`, `.fill()`, `.toBeVisible()` — all familiar
- ✅ Built-in HTML reports via `mobilewright-report`
- ✅ Simple config via `mobilewright.config.ts`

---

## Quick Start

### Prerequisites

- Node.js 18+
- Android emulator or physical device connected (for Android)
- Xcode (for iOS)

### Install

```bash
npm install mobilewright @mobilewright/test
```

### Configure

Create `mobilewright.config.ts`:

```ts
import { defineConfig } from 'mobilewright';

export default defineConfig({
  platform: 'android',
  bundleId: 'com.your.app',
  deviceName: /Medium_Phone/,
  installApps: './builds/YourApp.apk',
  timeout: 30_000,
});
```

### Write Tests

```ts
import { test, expect } from '@mobilewright/test';

test('app launches and shows home screen', async ({ screen }) => {
  await expect(screen.getByText('Welcome')).toBeVisible();
});

test('can tap a button', async ({ screen }) => {
  await screen.getByTestId('submit_button').tap();
  await expect(screen.getByText('Success')).toBeVisible();
});

test('can fill a form', async ({ screen }) => {
  await screen.getByTestId('input_username').fill('user@example.com');
  await screen.getByTestId('input_password').fill('password123');
  await screen.getByText('Login').tap();
});
```

### Run Tests

```bash
npx mobilewright
```

---

## Project Structure

```
├── mobilewright.config.ts   # Framework config (platform, device, app)
├── tests/
│   └── example.spec.ts      # Your test files
├── builds/
│   └── YourApp.apk          # App binary (gitignored)
└── mobilewright-report/
    └── index.html           # HTML test report
```

---

## Example Test Suite (Sauce Labs Demo App)

The `tests/example.spec.ts` in this repo tests the [Sauce Labs My Demo App](https://github.com/saucelabs/my-demo-app-android):

| Test | Description |
|------|-------------|
| App Launch | Verifies catalog screen loads |
| Add to Cart | Taps product → adds to cart → checks badge |
| Login Flow | Navigates menu → logs in → verifies redirect |

---

## Why MobileWright?

| Feature | Appium | Detox | MobileWright |
|---------|--------|-------|--------------|
| Playwright-like API | ❌ | ❌ | ✅ |
| TypeScript-first | Partial | ✅ | ✅ |
| Zero driver config | ❌ | Partial | ✅ |
| Web + Mobile same syntax | ❌ | ❌ | ✅ |

---

## POC Status

This repository is a **Proof of Concept** demonstrating MobileWright's API and test patterns. It uses the publicly available Sauce Labs Android demo app.

---

## License

MIT
