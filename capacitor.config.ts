import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'ua.edu.nau.newsfeed',
  appName: 'News Feed',
  webDir: 'dist/news-feed/browser',
  plugins: {
    // Нативні HTTP-запити: обходять CORS-обмеження NewsAPI у WebView
    CapacitorHttp: { enabled: true },
  },
};

export default config;
