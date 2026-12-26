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
  for (const [, path] of html.matchAll(/(?:src|href)=["']\.\/(assets\/[^"']+)["']/g)) {
    check(existsSync(join(game, path)), `${page} 缺少资源 ${path}`);
    referenced.add(path);
  }
}
for (const name of readdirSync(join(game, "assets"))) {
  if (/^city-.*\.(js|css)$/.test(name)) {
    check(referenced.has(`assets/${name}`), `发现未引用的旧构建 assets/${name}`);
  }
}

const model = join(game, hero, "DeepSeek-chan.web.vrm");
check(gunzipSync(readFileSync(model + ".bin")).equals(readFileSync(model)), "游戏与角色页的鲸鲸模型不一致");
check(existsSync(join(game, "assets/characters/mask/mask-phantom.glb")), "缺少怪盗面具");
check(!existsSync(join(game, hero, "mask-phantom.glb")) && !existsSync("public/characters/mask-phantom.glb"), "旧路径下有重复的怪盗面具");

const parts = join(game, "assets/city/parts");
check(existsSync(parts), "缺少城市分块目录");
if (existsSync(parts)) {
  const bundle = [...referenced].find(name => /^assets\/city-.*\.js$/.test(name));
  const expected = new Set([...readFileSync(join(game, bundle), "utf8").matchAll(/parts\/([a-f0-9]{20}\.bin)/g)].map(match => match[1]));
  check(expected.size > 0, "未找到城市分块清单");
  for (const name of readdirSync(parts)) check(expected.delete(name), "过期城市分块 " + name);
  check(!expected.size, "缺少城市分块 " + [...expected]);
  check(!existsSync(join(game, "assets/city/city.bin")), "城市存了两份");
}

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
