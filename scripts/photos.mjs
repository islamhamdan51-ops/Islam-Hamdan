/**
 * Photo pipeline: photos/ (any format) -> public/photos/*.webp + src/data/photos.json
 *
 *   photos/site/     photos the page places by name (portrait, planting ...)
 *   photos/gallery/  every file here appears in the gallery automatically
 *
 * Reads HEIC/HEIF, CR3/CR2/NEF/ARW/DNG (embedded preview), JPEG, PNG, WebP, AVIF, TIFF, GIF, SVG.
 * Re-encoding drops all metadata, including GPS coordinates.
 * Originals stay on this computer (git-ignored); only the generated files are committed.
 */
import { createHash } from "node:crypto";
import { existsSync } from "node:fs";
import { mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { isMainThread, parentPort, Worker, workerData } from "node:worker_threads";
import sharp from "sharp";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SRC = path.join(ROOT, "photos");
const OUT = path.join(ROOT, "public", "photos");
const MANIFEST = path.join(ROOT, "src", "data", "photos.json");
const WIDTHS = [480, 960, 1600, 2400];
const VERSION = 1; // bump to force a full rebuild
const HEIF = /\.(heic|heif|hif)$/i;
const RAW = /\.(cr3|cr2|nef|arw|dng|raf|orf|rw2)$/i;
const PLAIN = /\.(jpe?g|jfif|png|webp|avif|tiff?|gif|svg)$/i;

/** Camera RAW files carry a full-size JPEG preview; return the largest one. */
async function rawPreview(buffer) {
  let best = null;
  for (let i = buffer.indexOf("ffd8ff", 0, "hex"); i >= 0; i = buffer.indexOf("ffd8ff", i + 3, "hex")) {
    try {
      const slice = buffer.subarray(i);
      const { width = 0 } = await sharp(slice, { failOn: "none" }).metadata();
      if (width > (best?.width ?? 0)) best = { width, slice };
    } catch {
      /* not a real JPEG start */
    }
  }
  if (!best) throw new Error("no JPEG preview inside this RAW file");
  return best.slice;
}

async function decode(file) {
  const buffer = await readFile(file);
  if (RAW.test(file)) return rawPreview(buffer);
  if (HEIF.test(file)) {
    const { default: convert } = await import("heic-convert");
    return Buffer.from(await convert({ buffer, format: "JPEG", quality: 0.95 }));
  }
  return buffer;
}

async function build({ file, id, hash, edit }) {
  const upright = await sharp(await decode(file), { failOn: "none" }).rotate().toBuffer({ resolveWithObject: true });
  let { width, height } = upright.info;
  let image = sharp(upright.data);
  if (edit.crop) {
    const [x, y, w, h] = edit.crop;
    const box = { left: Math.round(x * width), top: Math.round(y * height), width: Math.floor(w * width), height: Math.floor(h * height) };
    image = image.extract(box);
    ({ width, height } = box);
  }
  // work from one reduced copy: 48-megapixel originals are slow to resize four times
  const master = await image.resize({ width: Math.min(width, 2400) }).removeAlpha().toColourspace("srgb").png({ compressionLevel: 0 }).toBuffer();
  const graded = () => (edit.balance ? sharp(master).linear(edit.balance, [0, 0, 0]) : sharp(master));
  const widths = [...WIDTHS, ...(edit.widths ?? [])].sort((a, b) => a - b).filter((w) => w < width);
  if (width <= 2400) widths.push(width);
  await Promise.all(widths.map((w) => graded().resize({ width: w }).webp({ quality: edit.quality ?? (w > 1600 ? 74 : 79), smartSubsample: Boolean(edit.quality) }).toFile(path.join(OUT, `${id}-${hash}-${w}.webp`))));
  const { dominant: d } = await graded().stats();
  return { id, file: `${id}-${hash}`, w: width, h: height, widths, tone: `rgb(${d.r} ${d.g} ${d.b})` };
}

if (!isMainThread) {
  sharp.concurrency(1);
  parentPort.on("message", async (job) => {
    try {
      parentPort.postMessage({ ok: await build(job) });
    } catch (error) {
      parentPort.postMessage({ failed: job.file, reason: String(error?.message ?? error) });
    }
  });
} else {
  await main();
}

async function main() {
  if (!existsSync(SRC) || !(await list("site")).concat(await list("gallery")).length) {
    console.log("photos: no originals on this machine, using the committed images.");
    return;
  }
  await mkdir(OUT, { recursive: true });
  const settings = JSON.parse(await readFile(path.join(SRC, "settings.json"), "utf8").catch(() => "{}"));
  const previous = JSON.parse(await readFile(MANIFEST, "utf8").catch(() => "{}"));
  const known = new Map([...Object.values(previous.site ?? {}), ...(previous.gallery ?? [])].map((p) => [p.file, p]));

  const jobs = [];
  const done = [];
  for (const group of ["site", "gallery"]) {
    for (const name of await list(group)) {
      const file = path.join(SRC, group, name);
      const key = path.parse(name).name;
      const edit = settings[group]?.[key] ?? {};
      const id = (group === "site" ? "" : "g-") + (key.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "photo");
      const hash = createHash("sha1").update(await readFile(file)).update(JSON.stringify([VERSION, name, edit.crop, edit.balance].concat(edit.quality ?? [], edit.widths ?? []))).digest("hex").slice(0, 8);
      const cached = known.get(`${id}-${hash}`);
      const ready = cached && cached.widths.every((w) => existsSync(path.join(OUT, `${cached.file}-${w}.webp`)));
      const meta = { group, key, edit };
      if (ready) done.push({ ...meta, photo: cached });
      else jobs.push({ ...meta, file, id, hash });
    }
  }

  const failed = [];
  const queue = [...jobs];
  const size = Math.min(jobs.length, Math.max(1, Math.min(4, os.cpus().length - 2)));
  await Promise.all(Array.from({ length: size }, () => new Promise((resolve) => {
    const worker = new Worker(fileURLToPath(import.meta.url), { workerData });
    let job;
    const next = () => {
      job = queue.shift();
      if (job) worker.postMessage(job);
      else worker.terminate().then(resolve);
    };
    worker.on("message", (m) => {
      if (m.ok) done.push({ ...job, photo: m.ok });
      else failed.push({ ...m, group: job.group });
      next();
    });
    worker.on("error", (error) => {
      failed.push({ failed: job?.file, group: job?.group, reason: error.message });
      resolve();
    });
    next();
  })));

  const site = {};
  const gallery = [];
  done.sort((a, b) => (a.edit.order ?? 999) - (b.edit.order ?? 999) || a.key.localeCompare(b.key));
  for (const { group, key, edit, photo } of done) {
    const { en, es, fr, ar, focus } = edit;
    const entry = { id: photo.id, file: photo.file, w: photo.w, h: photo.h, widths: photo.widths, tone: photo.tone, ...(focus && { focus }), ...(en && { en }), ...(es && { es }), ...(fr && { fr }), ...(ar && { ar }) };
    if (group === "site") site[key] = entry;
    else gallery.push(entry);
  }
  await writeFile(MANIFEST, JSON.stringify({ site, gallery }, null, 1) + "\n");

  // remove only files this script generated earlier and no longer uses
  if (!failed.length) {
    const live = new Set(done.flatMap(({ photo }) => photo.widths.map((w) => `${photo.file}-${w}.webp`)));
    for (const name of await readdir(OUT)) if (/-[0-9a-f]{8}-\d+\.webp$/.test(name) && !live.has(name)) await rm(path.join(OUT, name));
  }
  console.log(`photos: ${jobs.length - failed.length} converted, ${done.length - jobs.length + failed.length} unchanged.`);
  for (const f of failed) console.error(`photos: could not read ${f.failed}: ${f.reason}`);
  // a bad gallery file is skipped with a warning; the page cannot do without its placed photos
  if (failed.some((f) => f.group !== "gallery")) process.exitCode = 1;
}

async function list(group) {
  const names = await readdir(path.join(SRC, group)).catch(() => []);
  return names.filter((n) => HEIF.test(n) || RAW.test(n) || PLAIN.test(n)).sort();
}
