// Static files take precedence. Preserve the old missing paths without serving duplicate home pages.
const production = {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/index") {
      return env.ASSETS.fetch(new Request(new URL("/", url), {method:request.method}));
    }
    if (["/index.html","/404","/404.html","/_not-found.html"].includes(url.pathname)) {
      const page = await env.ASSETS.fetch(new URL("/404.html", url).href);
      return new Response(request.method === "HEAD" ? null : page.body, {
        status: 404,
        headers: {"Content-Type": "text/html; charset=utf-8", "Cache-Control":"no-store",
          "Strict-Transport-Security":"max-age=63072000", "X-Robots-Tag":"noindex"}
      });
    }
    return env.ASSETS.fetch(request);
  }
};
export default production;
