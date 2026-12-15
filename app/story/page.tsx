import type { Metadata } from "next";
import Board from "./Board";
import "./story.css";

export const metadata: Metadata = {
  title: "第一季分镜本",
  description: "从一段少了一个字的校园广播，到一座城市的选择。逐镜查看《大肥鱼异闻录》的故事、画面、声音和操作。",
};

export default function Story() {
  return <Board />;
}
