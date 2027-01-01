import type { NextConfig } from "next";
import { createHash } from "node:crypto";
import { readdirSync, readFileSync } from "node:fs";

const exporting = process.env.USI_STATIC === "1";
if (exporting && !["local", "preview", "validation", "production"].includes(process.env.USI_STAGE ?? "")) {
  throw new Error("Set USI_STAGE explicitly before exporting");
}
const digest = createHash("sha256");
if (exporting) {
  for (const path of ["prepare-static.cjs", ...readdirSync("public/images").sort().map(f => "public/images/" + f)]) {
    digest.update(path).update(readFileSync(path));
  }
}
const nextConfig: NextConfig = exporting ? {
  output: "export",
  generateBuildId: async () => process.env.USI_STATIC_BUILD_ID ?? null,
  env: { USI_IMAGE_REV: digest.digest("hex").slice(0, 16) },
  images: { loader: "custom", loaderFile: "./static-loader.ts",
    deviceSizes: [384, 640, 828, 1280, 1920], imageSizes: [] },
} : {};
export default nextConfig;
