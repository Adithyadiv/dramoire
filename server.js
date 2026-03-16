/**
 * DRAMOIRE — Notion API Proxy Server
 * 
 * Run this alongside your React app in Replit.
 * It proxies Notion API requests to avoid CORS issues.
 * 
 * SETUP IN REPLIT:
 * 1. Add this as server.js in root
 * 2. Add to Secrets: NOTION_TOKEN = your_notion_token
 * 3. Modify .replit to run both frontend and backend
 * 
 * Or use a single command:
 *   npm run start:all
 */

const express = require('express');
const cors = require('cors');
const https = require('https');

const app = express();
const PORT = process.env.PORT_PROXY || 3001;
const NOTION_TOKEN = process.env.NOTION_TOKEN;

app.use(cors({ origin: '*' }));
app.use(express.json());

// Health check
app.get('/health', (req, res) => res.json({ ok: true }));

// Proxy all Notion API requests
app.use('/notion', (req, res) => {
  if (!NOTION_TOKEN) {
    return res.status(500).json({ error: 'NOTION_TOKEN not configured' });
  }

  const notionPath = req.path;
  const options = {
    hostname: 'api.notion.com',
    path: `/v1${notionPath}`,
    method: req.method,
    headers: {
      'Authorization': `Bearer ${NOTION_TOKEN}`,
      'Notion-Version': '2022-06-28',
      'Content-Type': 'application/json',
    },
  };

  const proxyReq = https.request(options, (proxyRes) => {
    res.status(proxyRes.statusCode);
    proxyRes.pipe(res);
  });

  proxyReq.on('error', (err) => {
    console.error('Proxy error:', err);
    res.status(500).json({ error: err.message });
  });

  if (req.body && Object.keys(req.body).length > 0) {
    proxyReq.write(JSON.stringify(req.body));
  }

  proxyReq.end();
});

app.listen(PORT, () => {
  console.log(`🌿 Dramoire Notion proxy running on port ${PORT}`);
  if (!NOTION_TOKEN) {
    console.warn('⚠️  NOTION_TOKEN not set — add it to Replit Secrets');
  }
});
