import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { menuItems } from './src/data/menuData.js'

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const menuJsonPath = path.resolve(__dirname, 'menu.json');

// Helper to get admin passcode
const getAdminPasscode = () => {
  return process.env.ADMIN_PASSCODE || 'admin2026';
};

// Helper to parse POST request body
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

// API Server Plugin
const apiServerPlugin = () => ({
  name: 'api-server',
  configureServer(server) {
    server.middlewares.use(async (req, res, next) => {
      // Split query parameters if any
      const urlPath = req.url.split('?')[0];

      if (!urlPath.startsWith('/api')) {
        return next();
      }

      res.setHeader('Content-Type', 'application/json');

      try {
        // --- 1. GET /api/menu ---
        if (urlPath === '/api/menu' && req.method === 'GET') {
          let dynamicMap = {};
          if (fs.existsSync(menuJsonPath)) {
            const data = fs.readFileSync(menuJsonPath, 'utf8');
            dynamicMap = JSON.parse(data);
          } else {
            // Auto initialize menu.json
            menuItems.forEach(item => {
              dynamicMap[item.id] = {
                name: item.name,
                price: item.price,
                available: true
              };
            });
            fs.writeFileSync(menuJsonPath, JSON.stringify(dynamicMap, null, 2), 'utf8');
          }

          // Merge static details with dynamic settings (name, price, available)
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

        // --- 2. POST /api/admin/auth ---
        if (urlPath === '/api/admin/auth' && req.method === 'POST') {
          const body = await getRequestBody(req);
          const passcode = getAdminPasscode();
          if (body.password === passcode) {
            res.statusCode = 200;
            res.end(JSON.stringify({ success: true, token: 'the-spot-admin-session-token' }));
          } else {
            res.statusCode = 401;
            res.end(JSON.stringify({ success: false, message: 'Invalid passcode' }));
          }
          return;
        }

        // --- 3. POST /api/menu ---
        if (urlPath === '/api/menu' && req.method === 'POST') {
          const authHeader = req.headers['authorization'];
          const passcode = getAdminPasscode();
          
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
        console.error('API Error:', err);
        res.statusCode = 500;
        res.end(JSON.stringify({ error: 'Internal Server Error', message: err.message }));
      }
    });
  }
});

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue(), apiServerPlugin()],
})

