// Same answer as api/geo.js (Vercel), for Cloudflare Pages. Nothing is stored or sent elsewhere.
export function onRequestGet({ request }) {
  const c = request.cf || {};
  const num = v => (v && Number.isFinite(+v) ? +v : null);
  return Response.json(
    { city: c.city || null, country: c.country || null, lat: num(c.latitude), lon: num(c.longitude) },
    { headers: { 'Cache-Control': 'private, no-store' } }
  );
}
