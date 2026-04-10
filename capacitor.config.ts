import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'club.urbanparents.app',
  appName: 'my-app-test',
  webDir: 'dist',
  server: {
    url: 'http://localhost:5173',
    cleartext: true,
  }
};

export default config;
