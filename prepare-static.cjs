(async () => {
  const fs = await import("node:fs/promises");
  const {createHash} = await import("node:crypto");
  const {default: sharp} = await import("sharp");
  const files = async () => (await fs.readdir("out", {recursive:true})).sort();
  const paths = new Set();
  for (const page of (await files()).filter(x => x.endsWith(".html"))) {
    const html = await fs.readFile("out/" + page, "utf8");
    if (html.includes("/_next/image?")) throw Error("image proxy required");
    for (const m of html.matchAll(/optimized\/[a-f0-9]{16}\/[\w-]+\.\w+-\d+\.webp/g)) paths.add(m[0]);
  }
  if (!paths.size) throw Error("missing srcset");
  for (const path of paths) {
    const [,dir,file,width] = path.match(/^(optimized\/[a-f0-9]{16})\/([\w-]+\.\w+)-(\d+)\.webp$/);
    await fs.mkdir("out/"+dir, {recursive:true});
    const src = sharp("public/images/"+file);
    if ((await src.metadata()).width < +width) throw Error("Reduce widths: "+file);
    await src.rotate().resize({width:+width,withoutEnlargement:true}).webp({quality:75}).toFile("out/"+path);
  }
  if (process.env.USI_STAGE === "production") {
    await fs.copyFile("delivery/headers.txt", "out/_headers");
  }
  const hashes = {};
  for (const f of await files()) {
    if (!(await fs.stat("out/"+f)).isFile()) continue;
    const bytes = await fs.readFile("out/"+f);
    if (bytes.length > 25*1024**2 || /(^|\/)\.|\.map$/.test(f)) throw Error("unexpected asset "+f);
    hashes[f] = createHash("sha256").update(bytes).digest("hex");
  }
  for (const key of ["index.html","404.html","robots.txt","sitemap.xml","og-image.jpg"]) if(!hashes[key]) throw Error(key);
  await fs.writeFile("release-manifest.json", JSON.stringify({stage:process.env.USI_STAGE,hashes},null,2));
  console.log(paths.size, "optimized images;", Object.keys(hashes).length, "assets");
})();
