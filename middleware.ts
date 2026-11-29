export const config = {
  matcher: ['/((?!_astro/|_vercel/|favicon\\.|robots\\.txt|sitemap).*)'],
};

const CRAWLERS =
  /chatgpt-user|oai-searchbot|gptbot|perplexity-user|perplexitybot|claude-user|claude-searchbot|claudebot|bingbot|googlebot|applebot|duckduckbot|duckassistbot|yandexbot|meta-externalagent|bytespider/i;
const ASSET = /\.(?!(?:html?|txt|xml|md)$)[a-z0-9]{1,8}$/i;

export default function middleware(
  request: Request,
  ctx: { waitUntil: (p: Promise<unknown>) => void },
) {
  const ua = request.headers.get('user-agent') ?? '';
  const path = new URL(request.url).pathname;
  const site = process.env.PVUV_SITE;
  const token = process.env.PVUV_INGEST_TOKEN;

  if (
    (request.method === 'GET' || request.method === 'HEAD') &&
    CRAWLERS.test(ua) &&
    !path.startsWith('/api/') &&
    !path.startsWith('/_') &&
    !ASSET.test(path) &&
    site &&
    token
  ) {
    const ip =
      request.headers.get('x-real-ip') ??
      request.headers.get('x-forwarded-for')?.split(',')[0]?.trim();
    ctx.waitUntil(
      fetch(`https://api.pvuv.ai/v1/sites/${site}/crawler_hits`, {
        method: 'POST',
        headers: {
          authorization: `Bearer ${token}`,
          'content-type': 'application/json',
        },
        body: JSON.stringify({ hits: [{ ua, path, ip, ts: Date.now() }] }),
        signal: AbortSignal.timeout(3000),
      }).catch(() => {}),
    );
  }
  return new Response(null, { headers: { 'x-middleware-next': '1' } });
}
