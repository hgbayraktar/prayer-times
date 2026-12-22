// Approximate place of the visitor, from Vercel's own IP headers. Nothing is stored or sent elsewhere.
module.exports = (req, res) => {
  const h = req.headers;
  const num = v => (v && Number.isFinite(+v) ? +v : null);
  let city = h['x-vercel-ip-city'] || null;
  try { if (city) city = decodeURIComponent(city); } catch (e) {}
  res.setHeader('Cache-Control', 'private, no-store');
  res.status(200).json({ city, country: h['x-vercel-ip-country'] || null, lat: num(h['x-vercel-ip-latitude']), lon: num(h['x-vercel-ip-longitude']) });
};
