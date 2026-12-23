// Tells Bing, Yandex and others which pages exist (indexnow.org). It only ever sends this site's own sitemap.
export async function onRequestGet({ request }) {
  const host = 'www.ezanclock.com', key = '180b70da623239954f510f0faeb287e2';
  if (new URL(request.url).hostname !== host) return new Response('no', { status: 404 });
  const cache = caches.default, mark = new Request('https://' + host + '/api/indexnow-last');
  if (await cache.match(mark)) return Response.json({ skipped: 'sent less than an hour ago' });
  const xml = await (await fetch('https://' + host + '/sitemap.xml')).text();
  const urlList = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]);
  const out = {};
  for (const e of ['https://api.indexnow.org/indexnow', 'https://www.bing.com/indexnow', 'https://yandex.com/indexnow', 'https://search.seznam.cz/indexnow']) {
    try { out[new URL(e).hostname] = (await fetch(e, { method: 'POST', headers: { 'Content-Type': 'application/json; charset=utf-8' }, body: JSON.stringify({ host, key, keyLocation: `https://${host}/${key}.txt`, urlList }) })).status; } catch (x) { out[e] = 'error'; }
  }
  if (Object.values(out).some(v => v === 200 || v === 202)) await cache.put(mark, new Response('1', { headers: { 'Cache-Control': 'max-age=3600' } }));
  return Response.json({ out, sent: urlList.length });
}
