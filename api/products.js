// PUBLIC: returns the saved product list ({products:[...]}, or {products:null} if nothing saved yet)
import { list } from '@vercel/blob';

export default async function handler(req, res) {
  try {
    const { blobs } = await list({ prefix: 'data/products.json', limit: 1 });
    if (!blobs.length) {
      res.setHeader('Cache-Control', 'no-store');
      return res.status(200).json({ products: null });
    }
    const v = new Date(blobs[0].uploadedAt).getTime();
    const r = await fetch(blobs[0].url + '?v=' + v);
    if (!r.ok) throw new Error('Storage read failed');
    const data = await r.json();
    res.setHeader('Cache-Control', 'public, s-maxage=5, stale-while-revalidate=30');
    return res.status(200).json({ products: Array.isArray(data.products) ? data.products : [] });
  } catch (e) {
    res.setHeader('Cache-Control', 'no-store');
    return res.status(500).json({ error: String((e && e.message) || e) });
  }
}
