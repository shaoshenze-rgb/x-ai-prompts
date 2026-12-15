#!/usr/bin/env node
/**
 * Offline regression for capture_poster.mjs.
 * No browser and no network: a fake executable stands in for Chrome.
 * Fixtures stay under benchmarks/.tmp/ and are removed at the end.
 */

import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import crypto from "node:crypto";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HERE, "../..");
const SCRIPT = path.join(HERE, "capture_poster.mjs");
const WORK = path.join(REPO, "benchmarks/.tmp/capture-poster-reg");

const CRC_TABLE = (() => {
  const t = new Int32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    t[n] = c;
  }
  return t;
})();

function crc32(buf) {
  let c = ~0;
  for (let i = 0; i < buf.length; i++) c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return ~c >>> 0;
}

function chunk(type, data) {
  const body = Buffer.concat([Buffer.from(type, "ascii"), data]);
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(body));
  return Buffer.concat([len, body, crc]);
}

function ihdr(width, height, colorType) {
  const d = Buffer.alloc(13);
  d.writeUInt32BE(width, 0);
  d.writeUInt32BE(height, 4);
  d[8] = 8;
  d[9] = colorType;
  return d;
}

const SIG = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);

function buildPng({ width, height, colorType, raw, pad = 12000, breakCrc = false, omitIend = false, truncate = false }) {
  const parts = [SIG, chunk("IHDR", ihdr(width, height, colorType))];
  const text = Buffer.concat([Buffer.from("Comment\0", "ascii"), Buffer.alloc(pad, 0x20)]);
  parts.push(chunk("tEXt", text));
  let idat = chunk("IDAT", zlib.deflateSync(raw));
  if (breakCrc) idat[idat.length - 1] ^= 0xff;
  parts.push(idat);
  if (!omitIend) parts.push(chunk("IEND", Buffer.alloc(0)));
  let buf = Buffer.concat(parts);
  if (truncate) buf = buf.subarray(0, Math.min(buf.length, 24 + pad));
  if (buf.length < 10000) throw new Error(`fixture png too small (${buf.length})`);
  return buf;
}

function sha(buf) {
  return crypto.createHash("sha256").update(buf).digest("hex");
}

function assert(cond, message) {
  if (!cond) {
    console.error("FAIL:", message);
    process.exit(1);
  }
}

function writeFakeBrowser(dest) {
  fs.writeFileSync(
    dest,
    `#!/usr/bin/env node
import fs from "node:fs";
const arg = process.argv.find((a) => a.startsWith("--screenshot="));
if (!arg) process.exit(2);
const shot = arg.slice("--screenshot=".length);
const mode = process.env.FAKE_MODE || "partial";
if (mode === "timeout") {
  setInterval(() => {}, 1000);
} else if (mode === "partial") {
  fs.writeFileSync(shot, Buffer.alloc(20000, 0x41));
  process.exit(1);
} else {
  fs.writeFileSync(shot, fs.readFileSync(process.env.FAKE_PAYLOAD));
  process.exit(Number(process.env.FAKE_EXIT || "0"));
}
`
  );
  fs.chmodSync(dest, 0o755);
}

function makeProject(name) {
  const proj = path.join(WORK, name);
  fs.mkdirSync(path.join(proj, "benchmarks/scripts"), { recursive: true });
  fs.mkdirSync(path.join(proj, "benchmarks/assets"), { recursive: true });
  fs.mkdirSync(path.join(proj, "benchmarks/.tmp"), { recursive: true });
  fs.copyFileSync(SCRIPT, path.join(proj, "benchmarks/scripts/capture_poster.mjs"));
  fs.writeFileSync(path.join(proj, "benchmarks/.tmp/benchmark-poster.html"), "<!doctype html><title>poster</title>\n");
  const pngPath = path.join(proj, "benchmarks/assets/benchmark-leaderboard.png");
  const sentinel = Buffer.from(`SENTINEL-${name}-do-not-overwrite`);
  fs.writeFileSync(pngPath, sentinel);
  const fake = path.join(proj, "fake-browser.mjs");
  writeFakeBrowser(fake);
  return { proj, pngPath, fake, html: path.join(proj, "benchmarks/.tmp/benchmark-poster.html") };
}

function runCapture(proj, fake, env) {
  return spawnSync(process.execPath, ["benchmarks/scripts/capture_poster.mjs"], {
    cwd: proj,
    env: {
      ...process.env,
      POSTER_BROWSER: fake,
      ...env
    },
    encoding: "utf8"
  });
}

function residue(proj) {
  const tmpNames = fs.readdirSync(path.join(proj, "benchmarks/.tmp"));
  const assetNames = fs.readdirSync(path.join(proj, "benchmarks/assets"));
  return {
    runs: tmpNames.filter((n) => n.startsWith("poster-run-") || n.startsWith("poster-profile-")),
    shots: tmpNames.filter((n) => n.includes("shot")),
    stages: assetNames.filter((n) => n.startsWith(".leaderboard-stage")),
    html: fs.existsSync(path.join(proj, "benchmarks/.tmp/benchmark-poster.html"))
  };
}

function expectKept(label, proj, pngPath, before, result, snippet) {
  assert(result.status === 0, `${label} exit ${result.status} stderr=${result.stderr}`);
  assert(String(result.stdout).includes("SKIP:"), `${label} missing SKIP: ${result.stdout}`);
  if (snippet) assert(String(result.stdout).includes(snippet), `${label} stdout missing ${snippet}: ${result.stdout}`);
  const after = sha(fs.readFileSync(pngPath));
  assert(after === before, `${label} overwrote the old png`);
  const left = residue(proj);
  assert(left.runs.length === 0, `${label} left run dirs ${left.runs.join(",")}`);
  assert(left.shots.length === 0, `${label} left shot ${left.shots.join(",")}`);
  assert(left.stages.length === 0, `${label} left stage ${left.stages.join(",")}`);
  assert(left.html, `${label} removed render html`);
}

fs.rmSync(WORK, { recursive: true, force: true });
fs.mkdirSync(WORK, { recursive: true });

const cases = [];

{
  const { proj, pngPath, fake } = makeProject("partial");
  const before = sha(fs.readFileSync(pngPath));
  const result = runCapture(proj, fake, { FAKE_MODE: "partial" });
  expectKept("partial", proj, pngPath, before, result, "exit code 1");
  cases.push("partial");
}

{
  const { proj, pngPath, fake } = makeProject("timeout");
  const before = sha(fs.readFileSync(pngPath));
  const started = Date.now();
  const result = runCapture(proj, fake, { FAKE_MODE: "timeout", POSTER_BROWSER_TIMEOUT_MS: "400" });
  const elapsed = Date.now() - started;
  assert(elapsed < 5000, `timeout took ${elapsed}ms`);
  expectKept("timeout", proj, pngPath, before, result, "browser run failed");
  cases.push("timeout");
}

{
  const payload = buildPng({
    width: 1,
    height: 1,
    colorType: 6,
    raw: Buffer.from([0])
  });
  const { proj, pngPath, fake } = makeProject("short-inflate");
  const payloadPath = path.join(proj, "payload.png");
  fs.writeFileSync(payloadPath, payload);
  const before = sha(fs.readFileSync(pngPath));
  const result = runCapture(proj, fake, { FAKE_MODE: "payload", FAKE_PAYLOAD: payloadPath, FAKE_EXIT: "0" });
  expectKept("short-inflate", proj, pngPath, before, result, "scanline length");
  cases.push("short-inflate");
}

{
  const payload = buildPng({
    width: 1,
    height: 1,
    colorType: 2,
    raw: Buffer.from([0, 9, 8, 7]),
    breakCrc: true
  });
  const { proj, pngPath, fake } = makeProject("bad-crc");
  const payloadPath = path.join(proj, "payload.png");
  fs.writeFileSync(payloadPath, payload);
  const before = sha(fs.readFileSync(pngPath));
  const result = runCapture(proj, fake, { FAKE_MODE: "payload", FAKE_PAYLOAD: payloadPath });
  expectKept("bad-crc", proj, pngPath, before, result, "bad crc");
  cases.push("bad-crc");
}

{
  const payload = buildPng({
    width: 1,
    height: 1,
    colorType: 2,
    raw: Buffer.from([0, 1, 2, 3]),
    omitIend: true
  });
  const { proj, pngPath, fake } = makeProject("no-iend");
  const payloadPath = path.join(proj, "payload.png");
  fs.writeFileSync(payloadPath, payload);
  const before = sha(fs.readFileSync(pngPath));
  const result = runCapture(proj, fake, { FAKE_MODE: "payload", FAKE_PAYLOAD: payloadPath });
  expectKept("no-iend", proj, pngPath, before, result, "missing IEND");
  cases.push("no-iend");
}

{
  const payload = buildPng({
    width: 1,
    height: 1,
    colorType: 2,
    raw: Buffer.from([7, 1, 2, 3])
  });
  const { proj, pngPath, fake } = makeProject("bad-filter");
  const payloadPath = path.join(proj, "payload.png");
  fs.writeFileSync(payloadPath, payload);
  const before = sha(fs.readFileSync(pngPath));
  const result = runCapture(proj, fake, { FAKE_MODE: "payload", FAKE_PAYLOAD: payloadPath });
  expectKept("bad-filter", proj, pngPath, before, result, "bad filter");
  cases.push("bad-filter");
}

{
  const payload = buildPng({
    width: 1,
    height: 1,
    colorType: 0,
    raw: Buffer.from([0, 8])
  });
  const { proj, pngPath, fake } = makeProject("gray");
  const payloadPath = path.join(proj, "payload.png");
  fs.writeFileSync(payloadPath, payload);
  const before = sha(fs.readFileSync(pngPath));
  const result = runCapture(proj, fake, { FAKE_MODE: "payload", FAKE_PAYLOAD: payloadPath });
  expectKept("unsupported", proj, pngPath, before, result, "unsupported png format");
  cases.push("unsupported");
}

{
  const raw = Buffer.alloc(8 * (1 + 8 * 3));
  for (let y = 0; y < 8; y++) {
    const row = y * (1 + 24);
    raw[row] = 0;
    for (let x = 0; x < 24; x++) raw[row + 1 + x] = (x * 17 + y * 3) & 0xff;
  }
  const payload = buildPng({ width: 8, height: 8, colorType: 2, raw });
  const { proj, pngPath, fake, html } = makeProject("dir with space");
  const payloadPath = path.join(proj, "payload.png");
  fs.writeFileSync(payloadPath, payload);
  const before = sha(fs.readFileSync(pngPath));
  const result = runCapture(proj, fake, { FAKE_MODE: "payload", FAKE_PAYLOAD: payloadPath });
  assert(result.status === 0, `success exit ${result.status} ${result.stderr}`);
  assert(String(result.stdout).includes('"ok":true'), `success stdout ${result.stdout}`);
  const published = fs.readFileSync(pngPath);
  assert(sha(published) !== before, "success did not replace sentinel");
  assert(published.subarray(0, 8).equals(SIG), "success output is not a png");
  assert(published.readUInt32BE(16) === 8 && published.readUInt32BE(20) === 8, "success dimensions changed");
  const left = residue(proj);
  assert(left.runs.length === 0 && left.stages.length === 0 && left.shots.length === 0, `success residue ${JSON.stringify(left)}`);
  assert(fs.readFileSync(html, "utf8").includes("poster"), "success removed render html");
  cases.push("success-spaced");
}

{
  const { proj, pngPath, fake, html } = makeProject("prep-fail");
  const before = sha(fs.readFileSync(pngPath));
  fs.chmodSync(path.join(proj, "benchmarks/.tmp"), 0o555);
  let result;
  try {
    result = runCapture(proj, fake, { FAKE_MODE: "partial" });
  } finally {
    fs.chmodSync(path.join(proj, "benchmarks/.tmp"), 0o755);
  }
  assert(result.status === 0, `prep exit ${result.status}`);
  assert(String(result.stdout).includes("failed to prepare temp dir"), `prep stdout ${result.stdout}`);
  assert(sha(fs.readFileSync(pngPath)) === before, "prep overwrote png");
  assert(fs.existsSync(html), "prep removed html");
  const left = residue(proj);
  assert(left.runs.length === 0 && left.stages.length === 0, `prep residue ${JSON.stringify(left)}`);
  cases.push("prep-fail");
}

fs.rmSync(WORK, { recursive: true, force: true });
console.log(JSON.stringify({ ok: true, cases }));
