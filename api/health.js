module.exports = function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }
  const hasDb = Boolean(
    (process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL) &&
    (process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN)
  );
  return res.status(200).json({
    ok: true,
    version: '2.1.2',
    mode: hasDb ? 'upstash' : 'unconfigured',
    authRequired: Boolean(process.env.SYNC_SECRET)
  });
};
