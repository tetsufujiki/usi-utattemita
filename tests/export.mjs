import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { createHash } from "node:crypto";
const {stage, hashes} = JSON.parse(readFileSync("release-manifest.json","utf8"));
assert.ok(["validation","production","preview","local"].includes(stage));
assert.equal(stage, process.env.USI_STAGE);
if (stage === "production") {
  assert.ok(hashes._headers);
  assert.ok(readFileSync("out/_headers","utf8").includes("X-USI-Delivery: uta-static-v1"));
}
const files = readdirSync("out",{recursive:true,withFileTypes:true});
const paths = files.filter(f=>f.isFile()).map(f=>f.parentPath.slice(4)+"/"+f.name).map(s=>s.replace(/^\//,""));
assert.deepEqual(paths.sort(),Object.keys(hashes).sort());
for(const f of paths) {
  assert.equal(createHash("sha256").update(readFileSync("out/"+f)).digest("hex"), hashes[f]);
}
const html=readFileSync("out/index.html","utf8");
if (stage === "production") {
  for (const name of paths.filter(p => /^(index\.html|index\.txt|__next\.[^/]+\.txt)$/.test(p))) {
    const next = readFileSync("out/__uta-feb/" + name, "utf8");
    if (name === "index.html" || name === "index.txt" || name.includes("__PAGE__") || name.includes("_full")) {
      assert.ok(next.includes("12,000") && next.includes("15:30") && next.includes("初回LINEクーポン"));
      assert.ok(next.includes("price_2h_calendar") && next.includes("568repew"));
    }
    assert.doesNotMatch(next, /17時前|どちらも＋2,000円|1月31日ご利用分/);
  }
}
const root="https://utattemita.united-studio.com/";
assert.ok(html.includes('rel="canonical" href="'+root+'"'));
assert.ok(html.includes('property="og:image" content="'+root+'og-image.jpg"'));
assert.ok(readFileSync("out/sitemap.xml","utf8").includes(root));
assert.ok(readFileSync("out/robots.txt","utf8").includes(root+"sitemap.xml"));
const scripts=[...html.matchAll(/<script[^>]+type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)];
assert.ok(scripts.length>0);
for(const m of scripts) JSON.parse(m[1]);
assert.equal(html.includes("www.googletagmanager.com/gtag/js"),stage==="production");
assert.equal(html.includes("/_next/image?"),false);
assert.ok(html.includes("https://reserve.united-studio.com"));
for(const [,src] of html.matchAll(/(?:src|href)="\/(optimized\/[^"]+)"/g)) assert.ok(hashes[src]);
console.log("Verified",stage,paths.length,"assets");
