import http from 'http';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { menuItems } from './src/data/menuData.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const menuJsonPath = path.resolve(__dirname, 'menu.json');
const distPath = path.resolve(__dirname, 'dist');

const PORT = process.env.PORT || 3000;
const passcode = process.env.ADMIN_PASSCODE || 'admin2026';

// Map file extensions to MIME types
const MIME_TYPES = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'application/javascript',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.otf': 'font/otf'
};

// Helper to parse POST bodies
function getRequestBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', chunk => {
      body += chunk.toString();
    });
    req.on('end', () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch (err) {
        reject(err);
      }
    });
  });
}

// Ensure menu.json is initialized
function ensureMenuJson() {
  if (!fs.existsSync(menuJsonPath)) {
    const initialMap = {};
    menuItems.forEach(item => {
      initialMap[item.id] = {
        name: item.name,
        price: item.price,
        available: true
      };
    });
    fs.writeFileSync(menuJsonPath, JSON.stringify(initialMap, null, 2), 'utf8');
    console.log('[Server] menu.json initialized.');
  }
}

ensureMenuJson();

const server = http.createServer(async (req, res) => {
  const urlPath = req.url.split('?')[0];

  // API Endpoints
  if (urlPath.startsWith('/api')) {
    res.setHeader('Content-Type', 'application/json');
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

    if (req.method === 'OPTIONS') {
      res.statusCode = 204;
      res.end();
      return;
    }

    try {
      // 1. GET /api/menu
      if (urlPath === '/api/menu' && req.method === 'GET') {
        const data = fs.readFileSync(menuJsonPath, 'utf8');
        const dynamicMap = JSON.parse(data);

        const mergedItems = menuItems.map(item => {
          const dynamic = dynamicMap[item.id] || {};
          return {
            ...item,
            name: dynamic.name !== undefined ? dynamic.name : item.name,
            price: dynamic.price !== undefined ? dynamic.price : item.price,
            available: dynamic.available !== undefined ? dynamic.available : true
          };
        });

        res.statusCode = 200;
        res.end(JSON.stringify(mergedItems));
        return;
      }

      // 2. POST /api/admin/auth
      if (urlPath === '/api/admin/auth' && req.method === 'POST') {
        const body = await getRequestBody(req);
        if (body.password === passcode) {
          res.statusCode = 200;
          res.end(JSON.stringify({ success: true, token: 'the-spot-admin-session-token' }));
        } else {
          res.statusCode = 401;
          res.end(JSON.stringify({ success: false, message: 'Invalid passcode' }));
        }
        return;
      }

      // 3. POST /api/menu
      if (urlPath === '/api/menu' && req.method === 'POST') {
        const authHeader = req.headers['authorization'];
        if (!authHeader || (authHeader !== `Bearer the-spot-admin-session-token` && authHeader !== `Bearer ${passcode}`)) {
          res.statusCode = 403;
          res.end(JSON.stringify({ success: false, message: 'Unauthorized' }));
          return;
        }

        const body = await getRequestBody(req);
        if (body && typeof body === 'object') {
          fs.writeFileSync(menuJsonPath, JSON.stringify(body, null, 2), 'utf8');
          res.statusCode = 200;
          res.end(JSON.stringify({ success: true, message: 'Menu updated successfully' }));
        } else {
          res.statusCode = 400;
          res.end(JSON.stringify({ success: false, message: 'Invalid body' }));
        }
        return;
      }

      res.statusCode = 404;
      res.end(JSON.stringify({ error: 'Not Found' }));
    } catch (err) {
      console.error('[API Error]:', err);
      res.statusCode = 500;
      res.end(JSON.stringify({ error: 'Internal Server Error', message: err.message }));
    }
    return;
  }

  // Serve Static Files (from /dist folder)
  let filePath = path.join(distPath, urlPath === '/' ? 'index.html' : urlPath);

  // Guard against directory traversal
  const relative = path.relative(distPath, filePath);
  const isSafe = relative && !relative.startsWith('..') && !path.isAbsolute(relative);

  if (!isSafe && urlPath !== '/') {
    res.statusCode = 403;
    res.setHeader('Content-Type', 'text/plain');
    res.end('Forbidden');
    return;
  }

  const extname = path.extname(filePath);
  let contentType = MIME_TYPES[extname] || 'application/octet-stream';

  fs.readFile(filePath, (error, content) => {
    if (error) {
      if (error.code === 'ENOENT') {
        // Serve index.html as a fallback for SPA routing if needed, or simply return 404
        const indexHtml = path.join(distPath, 'index.html');
        fs.readFile(indexHtml, (err, htmlContent) => {
          if (err) {
            res.statusCode = 404;
            res.setHeader('Content-Type', 'text/plain');
            res.end('Not Found');
          } else {
            res.statusCode = 200;
            res.setHeader('Content-Type', 'text/html');
            res.end(htmlContent, 'utf-8');
          }
        });
      } else {
        res.statusCode = 500;
        res.setHeader('Content-Type', 'text/plain');
        res.end(`Server Error: ${error.code}`);
      }
    } else {
      res.statusCode = 200;
      res.setHeader('Content-Type', contentType);
      res.end(content, 'utf-8');
    }
  });
});

server.listen(PORT, () => {
  console.log(`[Server] running in production mode at http://localhost:${PORT}`);
});
