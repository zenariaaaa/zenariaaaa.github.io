import { readdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const imageRoot = path.resolve("img");
const sourceExtensions = new Set([".png", ".jpg", ".jpeg"]);

async function findImages(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const entryPath = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...await findImages(entryPath));
    else if (sourceExtensions.has(path.extname(entry.name).toLowerCase())) files.push(entryPath);
  }

  return files;
}

const images = await findImages(imageRoot);

for (const sourcePath of images) {
  const outputPath = sourcePath.replace(/\.(png|jpe?g)$/i, ".webp");
  await sharp(sourcePath)
    .resize({ width: 1600, height: 1600, fit: "inside", withoutEnlargement: true })
    .webp({ quality: 88, effort: 5 })
    .toFile(outputPath);
  console.log(`${path.relative(process.cwd(), sourcePath)} -> ${path.relative(process.cwd(), outputPath)}`);
}
