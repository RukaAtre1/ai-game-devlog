import { readFileSync } from "node:fs";
import path from "node:path";

/** 故事正本：content/story/season-1.md。故事页和设定页的大纲都从这里读。 */

export type Side =
  | { kind: "pic"; sheet: number | null; tile: number; caption: string }
  | { kind: "play"; who: string; skill: string; how: string };

export type Block = { text: string; side: Side[] };

export type Chapter = { id: string; title: string; when: string; gist: string; blocks: Block[] };

export function readNovel(): Chapter[] {
  const raw = readFileSync(path.join(process.cwd(), "content/story/season-1.md"), "utf8").replace(/\r/g, "");
  return raw.split(/^## /m).filter((c) => c.trim()).map((chunk, i) => {
    const lines = chunk.split("\n");
    const title = lines[0].trim();
    let when = "", gist = "";
    const blocks: Block[] = [];
    let pending: Side[] = [];
    for (const line of lines.slice(1)) {
      const t = line.trim();
      if (!t) continue;
      if (t.startsWith("@ ")) {
        [when, gist] = t.slice(2).split("|").map((x) => x.trim());
      } else if (t.startsWith("::图 ")) {
        const [head, caption = ""] = t.slice(4).split("|").map((x) => x.trim());
        const [a, b] = head.split(/\s+/);
        const side: Side = { kind: "pic", sheet: a === "待画" ? null : Number(a), tile: Number(b ?? 0), caption };
        (blocks.length ? blocks[blocks.length - 1].side : pending).push(side);
      } else if (t.startsWith("::玩法 ")) {
        const [head, how = ""] = t.slice(5).split("|").map((x) => x.trim());
        const [who, skill = ""] = head.split("·").map((x) => x.trim());
        const side: Side = { kind: "play", who, skill, how };
        (blocks.length ? blocks[blocks.length - 1].side : pending).push(side);
      } else {
        blocks.push({ text: t, side: [] });
        if (pending.length) { blocks[blocks.length - 1].side.push(...pending); pending = []; }
      }
    }
    return { id: `ch-${i}`, title, when, gist, blocks };
  });
}
