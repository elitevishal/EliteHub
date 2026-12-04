/**
 * Short-link passthrough
 * eliteofficial.in/<code>  ->  302  ->  url.eliteofficial.in/<code>
 */
const SHORT_HOST = 'https://url.eliteofficial.in';
const CODE_RE = /^\/[A-Za-z0-9_-]{2,30}$/;

export async function onRequest(context) {
  const url = new URL(context.request.url);
  const path = url.pathname;
  if (path === '/' || path === '') return context.next();
  if (CODE_RE.test(path)) {
    return Response.redirect(SHORT_HOST + path + url.search, 302);
  }
  return context.next();
}
