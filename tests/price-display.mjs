import assert from "node:assert/strict";
import { test } from "node:test";
import { priceDisplay } from "../lib/price-display.ts";
import worker, { homepageAsset } from "../delivery/production.mjs";

test("only homepage assets change; no early preview or redirect", async (t) => {
  const cutoff = Date.parse("2027-01-31T15:00:00Z");
  const clock = t.mock.method(Date, "now", () => cutoff - 1);
  const env = { ASSETS: { fetch: req => new Response(new URL(req.url).pathname) } };
  const get = path => worker.fetch(new Request("https://utattemita.united-studio.com" + path), env);
  const paths = ["/", "/index", "/index.txt", "/__next.__PAGE__.txt", "/__next._full.txt"];
  for (const path of paths) {
    assert.equal(await (await get(path + "?date=2027-02-01")).text(), path === "/index" ? "/" : path);
  }
  assert.equal((await get("/__uta-feb/")).status, 404);
  clock.mock.mockImplementation(() => cutoff);
  for (const path of paths) {
    const result = await get(path);
    assert.equal(await result.text(), "/__uta-feb" + (path === "/index" ? "/" : path));
    assert.match(result.headers.get("Cache-Control"), /must-revalidate/);
  }
  assert.equal(homepageAsset("/og-image.jpg", cutoff), null);
});

test("uses midnight in Japan on February 1, with no January change", () => {
  for (const [instant, expected] of [
    ["2027-01-09T14:59:59.999Z", "current"],
    ["2027-01-09T15:00:00Z", "current"],
    ["2027-01-31T14:59:59.999Z", "current"],
    ["2027-01-31T15:00:00Z", "new"],
  ]) {
    assert.equal(priceDisplay(Date.parse(instant), "production"), expected);
  }
});

test("manual variants are preview-only", () => {
  for (const variant of ["current", "new"]) {
    assert.equal(priceDisplay(0, "preview", variant), variant);
    assert.throws(() => priceDisplay(0, "production", variant));
  }
  assert.throws(() => priceDisplay(0, "preview", "invalid"));
});
