import { createHash } from "node:crypto";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join, relative } from "node:path";
import { gunzipSync } from "node:zlib";

const game = "public/game";
const hero = "assets/characters/whale-girl";
function check(ok, reason) {
  if (!ok) {
    console.error(reason);
    process.exitCode = 1;
  }
}

// Vite changes the bundle names with every build. The viewer shares this directory.
const referenced = new Set();
for (const page of ["city.html", "character-preview.html"]) {
  const html = readFileSync(join(game, page), "utf8");
  if (page === "city.html") {
    // Even a same-origin manifest omits the session cookie unless explicitly requested.
    const link = html.match(/<link\b[^>]*\brel=["']manifest["'][^>]*>/i)?.[0] ?? "";
    check(/\bcrossorigin=["']use-credentials["']/i.test(link), "主屏幕清单需要保留受保护预览的登录状态");
  }
  for (const [, path] of html.matchAll(/(?:src|href)=["']\.\/((?:assets\/|app\/)[^"']+|shibuya\.webmanifest)["']/g)) {
    check(existsSync(join(game, path)), `${page} 缺少资源 ${path}`);
    referenced.add(path);
  }
}
// The manifest sits beside city.html so it works under /game/ and at the root.
const manifest = "shibuya.webmanifest";
check(referenced.has(manifest), "缺少主屏幕入口");
if (existsSync(join(game, manifest))) {
  const app = JSON.parse(readFileSync(join(game, manifest), "utf8"));
  check(app.start_url === "./city.html" && app.scope === "./", "主屏幕启动路径不匹配");
  check(app.display === "fullscreen" && app.orientation === "landscape", "主屏幕横屏设置不匹配");
  for (const size of [192, 512]) {
    const icon = app.icons.find(i => i.sizes === `${size}x${size}` && i.type === "image/png");
    check(icon && existsSync(join(game, icon.src)), "缺少主屏幕图标 " + size);
  }
}
// Vite references the title in HTML and the harbour illustration from CSS.
for (const path of [...referenced]) {
  if (!/^assets\/city-.*\.css$/.test(path) || !existsSync(join(game, path))) continue;
  const css = readFileSync(join(game, path), "utf8");
  for (const [, file] of css.matchAll(/url\(\s*["']?\.\/([^"')]+\.svg)["']?\s*\)/g)) {
    const asset = `assets/${file}`;
    check(existsSync(join(game, asset)), `${path} 缺少资源 ${asset}`);
    referenced.add(asset);
  }
}
for (const name of readdirSync(join(game, "assets"))) {
  if (/^(?:city-.*\.(?:js|css)|(?:summer|bay)-.*\.svg)$/.test(name)) {
    check(referenced.has(`assets/${name}`), `发现未引用的旧构建 assets/${name}`);
  }
}

const model = join(game, hero, "DeepSeek-chan.web.vrm");
check(existsSync(join(game, "assets/characters/mask/mask-phantom.glb")), "缺少怪盗面具");
check(!existsSync(join(game, hero, "mask-phantom.glb")) && !existsSync("public/characters/mask-phantom.glb"), "旧路径下有重复的怪盗面具");

// Each part is immutable. Check the hashes and the order the game will decode.
const bundle = [...referenced].find(name => /^assets\/city-.*\.js$/.test(name));
const code = bundle && existsSync(join(game, bundle)) ? readFileSync(join(game, bundle), "utf8") : "";
const entries = [...code.matchAll(/"(city|characters\/whale-girl)\/parts\/([a-f0-9]{20}\.bin)",(\d+)/g)];
function gzipParts(folder, legacy) {
  const parts = join(game, "assets", folder, "parts");
  const old = legacy.slice(0, -4);
  for (const name of readdirSync(join(game, "assets", folder))) {
    if (name.startsWith(old + ".") && name.endsWith(".bin")) {
      check(false, "仍有旧的整包或编号分块 " + name);
    }
  }
  check(existsSync(parts), "缺少分块目录 " + parts);
  const ordered = entries.filter(match => match[1] === folder);
  check(ordered.length > 0, "未找到分块清单 " + folder);
  if (!existsSync(parts) || !ordered.length) return;
  const expected = new Set(ordered.map(match => match[2]));
  for (const name of readdirSync(parts)) check(expected.delete(name), "过期分块 " + join(parts, name));
  check(!expected.size, "缺少分块 " + [...expected]);
  if (expected.size) return;
  const chunks = ordered.map(([, , name, size]) => {
    const bytes = readFileSync(join(parts, name));
    const hash = createHash("sha256").update(bytes).digest("hex").slice(0, 20);
    check(bytes.length === Number(size) && name === hash + ".bin", "分块内容不匹配 " + name);
    return bytes;
  });
  try {
    return gunzipSync(Buffer.concat(chunks));
  } catch {
    check(false, "无法依次解压分块 " + folder);
  }
}
const town = gzipParts("city", "city.bin");
if (town) {
  const { parts } = JSON.parse(readFileSync(join(game, "assets/city/city.json"), "utf8"));
  check(town.length === parts.flatMap(p => p.z).reduce((a, b) => a + b, 0), "城市数据与网格清单不匹配");
}
const player = gzipParts("characters/whale-girl", "DeepSeek-chan.web.vrm.bin");
if (player) check(existsSync(model) && player.equals(readFileSync(model)), "游戏与角色页的鲸鲸模型不一致");

// With a local dist, verify the whole release without overwriting the viewer.
const dist = process.argv[2];
if (dist) {
  check(existsSync(join(dist, "city.html")), "指定的构建目录缺少 city.html");
  for (const file of readdirSync(dist, { recursive: true, withFileTypes: true })) {
    if (!file.isFile()) continue;
    const source = join(file.parentPath, file.name);
    const target = join(game, relative(dist, source));
    check(existsSync(target) && readFileSync(target).equals(readFileSync(source)), `与构建不一致 ${target}`);
  }
}
if (!process.exitCode) console.log("试玩资源检查通过");
