import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

import type { ViteDevServer, Connect } from 'vite';

function apiServerPlugin() {
  return {
    name: 'api-server-plugin',
    configureServer(server: ViteDevServer) {
      server.middlewares.use(async (req: Connect.IncomingMessage, res: Connect.ServerResponse, next: Connect.NextFunction) => {
        if (req.url && req.url.startsWith('/api')) {
          try {
            const { handleApiRequest } = await import('./server/router.js');
            await handleApiRequest(req, res);
          } catch (err) {
            console.error('[API middleware error]:', err);
            next(err as Error);
          }
        } else {
          next();
        }
      });
    }
  };
}

export default defineConfig({
  plugins: [
    tailwindcss(),
    react(),
    apiServerPlugin(),
  ],
})

