import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';

// Local data: JSON collections read from LOCAL_DATA_DIR (for example D:\metaverse_\database).
// Defaults to ./local-data, which holds dummy data only, for tests.
const COLLECTIONS = new Set(['consent_records', 'sessions', 'scripted_dialogue']);
const dataDir = process.env.LOCAL_DATA_DIR || path.resolve(process.cwd(), 'local-data');

// Assets: 3D, 2D and audio files read from LOCAL_ASSETS_DIR (for example D:\metaverse_\assets).
// Defaults to ./local-assets. Only the three category folders are served.
const ASSET_CATEGORIES = new Set(['3d', '2d', 'audio']);
const assetsDir = process.env.LOCAL_ASSETS_DIR || path.resolve(process.cwd(), 'local-assets');
const MIME = { '.glb': 'model/gltf-binary', '.gltf': 'model/gltf+json', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.ogg': 'audio/ogg', '.mp3': 'audio/mpeg', '.wav': 'audio/wav' };

function listCategory(cat) {
  const dir = path.join(assetsDir, cat);
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter((f) => !f.startsWith('.'));
}

function localAssets() {
  return {
    name: 'local-assets',
    configureServer(server) {
      server.middlewares.use('/api/assets/', (req, res) => {
        const url = (req.url || '').split('?')[0];
        if (url === '/manifest' || url === 'manifest') {
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ '3d': listCategory('3d'), '2d': listCategory('2d'), audio: listCategory('audio') }));
          return;
        }
        const m = url.match(/^\/file\/([^/]+)\/([^/]+)$/);
        if (!m) { res.statusCode = 404; res.end('Not found'); return; }
        const cat = decodeURIComponent(m[1]);
        const name = decodeURIComponent(m[2]);
        if (!ASSET_CATEGORIES.has(cat) || name.includes('..') || name.startsWith('.') || /[\\/]/.test(name)) {
          res.statusCode = 404; res.end('Not found'); return;
        }
        const file = path.join(assetsDir, cat, name);
        if (!fs.existsSync(file)) { res.statusCode = 404; res.end('Not found'); return; }
        res.setHeader('Content-Type', MIME[path.extname(name).toLowerCase()] || 'application/octet-stream');
        res.end(fs.readFileSync(file));
      });
    },
  };
}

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
  plugins: [react(), localData(), localAssets()],
  server: { port: 5173, strictPort: true },
});
