// Serve the Google Search Console verification file at its exact .html path.
// Cloudflare Pages otherwise redirects *.html to an extensionless URL.
const BODY = 'google-site-verification: google40cf3775ee1215fd.html\n';

export async function onRequest({ request }) {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    return new Response('Method Not Allowed', { status: 405, headers: { Allow: 'GET, HEAD' } });
  }
  return new Response(request.method === 'HEAD' ? null : BODY, {
    status: 200,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'public, max-age=300',
    },
  });
}
