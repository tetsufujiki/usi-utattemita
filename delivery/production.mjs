import { priceDisplay } from "../lib/price-display.ts";

// Only the homepage and its Next navigation data change. ASSETS bypasses this worker.
export function homepageAsset(path, now) {
  if (path === "/index") path = "/";
  if (path !== "/" && path !== "/index.txt" && !/^\/__next\.[^/]+\.txt$/.test(path)) return null;
  return priceDisplay(now) === "new" ? "/__uta-feb" + path : path;
}

const production = {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname.startsWith("/__uta-feb")) {
      return new Response(null, {status:404, headers:{"Cache-Control":"no-store","X-Robots-Tag":"noindex"}});
    }
    const asset = homepageAsset(url.pathname, Date.now());
    if (asset) {
      const file = await env.ASSETS.fetch(new Request(new URL(asset, url), request));
      const response = new Response(file.body, file);
      response.headers.set("Cache-Control", "public, max-age=0, must-revalidate");
      return response;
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
