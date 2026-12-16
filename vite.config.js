import { defineConfig } from 'vite';
import { contactMiddleware } from './server/contact.mjs';

const contactPlugin = () => ({
  name: 'profile-contact',
  configureServer(server) { server.middlewares.use(contactMiddleware); },
  configurePreviewServer(server) { server.middlewares.use(contactMiddleware); }
});

export default defineConfig({
  plugins: [contactPlugin()],
  server: { host: '0.0.0.0', port: 5173, strictPort: true, allowedHosts: true, fs: { deny: ['.env', '.env.*', '*.{crt,pem}', '**/.git/**', '**/data/**'] } },
  preview: { host: '0.0.0.0', port: 4173, strictPort: true, allowedHosts: true },
  build: { target: 'es2020' }
});
