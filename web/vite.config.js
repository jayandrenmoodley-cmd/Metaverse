import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';

// Local data: JSON collections read from LOCAL_DATA_DIR (for example D:\metaverse_\database).
// Defaults to ./local-data, which holds dummy data only, for tests.
const COLLECTIONS = new Set(['consent_records', 'sessions', 'scripted_dialogue']);
const dataDir = process.env.LOCAL_DATA_DIR || path.resolve(process.cwd(), 'local-data');

function localData() {
  return {
    name: 'local-data',
    configureServer(server) {
      server.middlewares.use('/api/local/', (req, res) => {
        const name = (req.url || '').replace(/^\//, '').split('?')[0];
        if (!COLLECTIONS.has(name)) {
          res.statusCode = 404;
          res.end('Unknown collection');
          return;
        }
        const file = path.join(dataDir, `${name}.json`);
        const text = fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : '[]';
        res.setHeader('Content-Type', 'application/json');
        res.end(text);
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), localData()],
  server: { port: 5173, strictPort: true },
});
