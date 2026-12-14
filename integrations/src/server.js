import express from 'express';
import { getShop, setProductMetafields } from './admin-graphql.js';
import { safeEqual } from './auth.js';
import { createWebhookRouter } from './webhooks.js';

const app = express();
const port = Number(process.env.PORT || 3000);

app.disable('x-powered-by');

// Webhooks must receive the raw body for HMAC verification.
app.use(createWebhookRouter());

app.use(express.json({ limit: '1mb' }));

function requireInternalToken(req, res, next) {
  const header = req.get('authorization') || '';
  const provided = header.startsWith('Bearer ') ? header.slice(7) : '';

  if (!safeEqual(provided, process.env.INTERNAL_API_TOKEN)) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  next();
}

app.get('/health', (_req, res) => {
  res.json({ ok: true });
});

app.get('/api/shop', requireInternalToken, async (_req, res) => {
  try {
    const shop = await getShop();
    res.json({ shop });
  } catch (error) {
    console.error('[api] shop query failed', error);
    res.status(502).json({ error: 'Shopify API request failed' });
  }
});

app.post('/api/products/:id/metafields/sync', requireInternalToken, async (req, res) => {
  const { key = 'materials', value = '', type = 'single_line_text_field' } = req.body || {};

  if (!key || !type || value === '') {
    return res.status(422).json({ error: 'key, type and value are required' });
  }

  try {
    const metafields = await setProductMetafields(req.params.id, [
      {
        namespace: 'specs',
        key,
        type,
        value: String(value),
      },
    ]);

    res.json({ metafields });
  } catch (error) {
    console.error('[api] metafield sync failed', error);
    res.status(502).json({ error: 'Metafield sync failed' });
  }
});

app.use((_req, res) => {
  res.status(404).json({ error: 'Not found' });
});

app.listen(port, () => {
  console.log(`[server] listening on http://localhost:${port}`);
});
