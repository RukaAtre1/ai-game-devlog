import { readFileSync } from "node:fs";
import type { Metadata } from "next";
import Board from "./Board";
import "./story.css";

export const metadata: Metadata = {
  title: "第一季分镜本",
  description: "全城都听见你投降了。你却刚刚登上末班车。逐镜查看《大肥鱼异闻录》的故事、画面、声音和操作。",
};

export default function Story() {
  return <Board book={readFileSync("public/story/blender-prompts.md","utf8").replace(/\r/g,"")} />;
}
