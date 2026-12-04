/**
 * Short-link passthrough
 * ------------------------------------------------------------
 * eliteofficial.in/<code>  ->  url.eliteofficial.in/<code>
 *
 * Hub page aur static files normal chalti hain.
 * Sirf short-code jaisa path shortener par redirect hota hai.
 */

const SHORT_HOST = 'https://url.eliteofficial.in';
const CODE_RE = /^\/[A-Za-z0-9_-]{2,30}$/;

export async function onRequest(context) {
  const url = new URL(context.request.url);
  const path = url.pathname;

  // root aur static files -> hub hi serve kare
  if (path === '/' || path === '') return context.next();

  // short code jaisa dikhta hai? -> shortener par bhejo
  if (CODE_RE.test(path)) {
    return Response.redirect(SHORT_HOST + path + url.search, 302);
  }

  return context.next();
}
