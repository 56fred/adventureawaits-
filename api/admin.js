// PRIVATE: password-protected. Actions: check | save | image
import { put } from '@vercel/blob';
import { timingSafeEqual } from 'node:crypto';

const same = (a, b) => {
  const x = Buffer.from(String(a || '')), y = Buffer.from(String(b || ''));
  return x.length === y.length && timingSafeEqual(x, y);
};
const str = (v, n) => String(v == null ? '' : v).slice(0, n);

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' });
  if (!process.env.ADMIN_PASSWORD) return res.status(500).json({ error: 'ADMIN_PASSWORD is not set in Vercel' });

  const b = req.body && typeof req.body === 'object' ? req.body : {};
  if (!same(b.password, process.env.ADMIN_PASSWORD)) {
    await new Promise(r => setTimeout(r, 800)); // slow down guessing
    return res.status(401).json({ error: 'Wrong password' });
  }

  try {
    if (b.action === 'check') return res.status(200).json({ ok: true });

    if (b.action === 'save') {
      if (!Array.isArray(b.products) || b.products.length > 500) return res.status(400).json({ error: 'Bad product list' });
      const products = b.products.map(p => ({
        id: str(p.id, 60) || 'p' + Date.now(),
        name: str(p.name, 200),
        price: str(p.price, 80),
        cat: str(p.cat, 60),
        desc: str(p.desc, 2000),
        img: /^https:\/\//.test(p.img || '') ? str(p.img, 1000) : '',
        sold: !!p.sold
      })).filter(p => p.name);
      await put('data/products.json', JSON.stringify({ products, updated: Date.now() }), {
        access: 'public', addRandomSuffix: false, allowOverwrite: true,
        contentType: 'application/json', cacheControlMaxAge: 60
      });
      return res.status(200).json({ ok: true, count: products.length });
    }

    if (b.action === 'image') {
      const m = /^data:image\/(jpeg|png|webp);base64,(.+)$/.exec(b.image || '');
      if (!m) return res.status(400).json({ error: 'Bad image' });
      const buf = Buffer.from(m[2], 'base64');
      if (buf.length > 2 * 1024 * 1024) return res.status(400).json({ error: 'Image too large' });
      const ext = m[1] === 'jpeg' ? 'jpg' : m[1];
      const blob = await put('img/' + Date.now() + '-' + Math.random().toString(36).slice(2, 8) + '.' + ext, buf, {
        access: 'public', addRandomSuffix: false, contentType: 'image/' + m[1]
      });
      return res.status(200).json({ url: blob.url });
    }

    return res.status(400).json({ error: 'Unknown action' });
  } catch (e) {
    return res.status(500).json({ error: String((e && e.message) || e) });
  }
}
