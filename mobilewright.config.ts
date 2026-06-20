import { defineConfig } from 'mobilewright';

export default defineConfig({
  platform: 'android',
  bundleId: 'com.saucelabs.mydemoapp.android',
  deviceName: /Medium_Phone/,
  installApps: './builds/Android-MyDemoAppRN.apk',
  timeout: 30_000,
});