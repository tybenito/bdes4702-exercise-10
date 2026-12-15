// Renders one welcome video for every name in names.json
import { bundle } from "@remotion/bundler";
import { renderMedia, selectComposition } from "@remotion/renderer";
import fs from "node:fs";
import path from "node:path";

const names = JSON.parse(fs.readFileSync("names.json", "utf8"));
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") });
const slug = (s) => s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

for (const [i, name] of names.entries()) {
  const inputProps = { name, message: "We’re glad you’re here." };
  const composition = await selectComposition({ serveUrl, id: "Welcome", inputProps });
  const file = `out/${String(i + 1).padStart(2, "0")}-${slug(name)}.mp4`;
  await renderMedia({ composition, serveUrl, codec: "h264", inputProps, outputLocation: file, muted: true });
  console.log(`${i + 1}/${names.length} ${file}`);
}
