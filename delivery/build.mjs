import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { randomUUID, createHash } from "node:crypto";
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { homepageAsset } from "./production.mjs";
import { priceDisplay } from "../lib/price-display.ts";

const buildId = randomUUID();
function build(february) {
  execFileSync("pnpm", ["build"], {
    stdio: "inherit",
    env: { ...process.env, USI_STATIC: "1", USI_STATIC_BUILD_ID: buildId,
      USI_BUILD_FEBRUARY: february ? "1" : "0" },
  });
}

function clientFiles() {
  return Object.fromEntries(readdirSync("out/_next", { recursive: true, withFileTypes: true })
    .filter(file => file.isFile()).map(file => {
      const name = file.parentPath + "/" + file.name;
      return [name, createHash("sha256").update(readFileSync(name)).digest("hex")];
    }));
}

// Capture the date-dependent files, then finish with today's static export.
if (process.env.USI_STAGE === "production") {
  build(true);
  const scheduled = new Map();
  for (const name of readdirSync("out")) {
    if (name === "index.html" || homepageAsset("/" + name, 0)) {
      scheduled.set(name, readFileSync("out/" + name));
    }
  }
  if (priceDisplay(Date.now()) === "current") {
    const shared = clientFiles();
    build(false);
    assert.deepEqual(clientFiles(), shared, "Price editions must share the same client assets");
  }
  mkdirSync("out/__uta-feb", {recursive: true});
  for (const [name, data] of scheduled) writeFileSync("out/__uta-feb/" + name, data);
} else {
  build(false);
}
execFileSync(process.execPath, ["prepare-static.cjs"], {stdio: "inherit"});
