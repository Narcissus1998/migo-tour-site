// Cloudflare Pages Function — injects the visitor's country into <html data-geo>
// so the inline language script can use it as a fallback signal (IP is only a
// tie-breaker; browser language always wins).
//
// Deployed automatically by Cloudflare Pages: /functions/_middleware.ts
// Note: because the HTML now varies by request attributes, keep HTML uncached
// (or cache per country) — static assets under /_astro and /images remain cached.

export const onRequest = async (context: any): Promise<Response> => {
  const response = await context.next();
  const contentType = response.headers.get('content-type') || '';

  if (!contentType.includes('text/html')) return response;

  const country = (context.request.cf && context.request.cf.country) || 'XX';

  const transformed = new HTMLRewriter()
    .on('html', {
      element(element: any) {
        element.setAttribute('data-geo', String(country).toUpperCase());
      },
    })
    .transform(response);

  const headers = new Headers(transformed.headers);
  headers.set('Cache-Control', 'public, max-age=0, must-revalidate');
  headers.set('Vary', 'Accept-Language');

  return new Response(transformed.body, {
    status: transformed.status,
    statusText: transformed.statusText,
    headers,
  });
};
