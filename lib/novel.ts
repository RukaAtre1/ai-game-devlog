import { readFileSync } from "node:fs";
import path from "node:path";

/** 第一季全文。一行一段，格式写在 content/story/README.md。章节大纲在 lib/season.ts。 */

export type Side =
  | { kind: "pic"; src: string | null; sheet: number; tile: number; caption: string }
  | { kind: "play"; who: string; skill: string; how: string };

/** p 正文，card 登记簿、信、大屏上的字，when 时间，head 小标题，break 换场 */
export type Block = { kind: "p" | "card" | "when" | "head" | "break"; text: string; side: Side[] };

export type Chapter = { id: string; title: string; when: string; blocks: Block[] };

function readSide(t: string): Side {
  const cut = t.indexOf(" ");
  const [head, body = ""] = t.slice(cut + 1).split("|").map((x) => x.trim());
  if (t.startsWith("::玩法 ")) {
    const [who, skill = ""] = head.split("·").map((x) => x.trim());
    return { kind: "play", who, skill, how: body };
  }
  if (head.startsWith("/")) return { kind: "pic", src: head, sheet: -1, tile: 0, caption: body };
  const [sheet, tile] = head === "待画" ? [-1, 0] : head.split(/\s+/).map(Number);
  return { kind: "pic", src: null, sheet, tile, caption: body };
}

export function readNovel(): Chapter[] {
  const raw = readFileSync(path.join(process.cwd(), "content/story/season-1.md"), "utf8").replace(/\r/g, "");
  return raw.split(/^## /m).filter((c) => c.trim()).map((chunk, i) => {
    const lines = chunk.split("\n");
    let when = "";
    const blocks: Block[] = [];
    let card: string[] = [];
    let pending: Side[] = [];
    const add = (kind: Block["kind"], text: string) => { blocks.push({ kind, text, side: pending }); pending = []; };
    const endCard = () => { if (card.length) { add("card", card.join("\n")); card = []; } };
    for (const line of lines.slice(1)) {
      if (line.startsWith(">")) { card.push(line.replace(/^> ?/, "")); continue; }
      endCard();
      const t = line.trim();
      if (!t) continue;
      if (t.startsWith("@ ")) when = t.slice(2).trim();
      else if (t === "::") add("break", "");
      else if (t.startsWith("::图 ") || t.startsWith("::玩法 ")) {
        const last = blocks.findLast((b) => b.kind !== "break");
        (last ? last.side : pending).push(readSide(t));
      }
      else if (t.startsWith("### ")) add("head", t.slice(4));
      else if (/^\*[^*]+\*$/.test(t)) add("when", t.slice(1, -1));
      else add("p", t);
    }
    endCard();
    return { id: `ch-${i + 1}`, title: lines[0].trim(), when, blocks };
  });
}
