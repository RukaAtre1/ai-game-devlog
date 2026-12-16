import type { Metadata } from "next";
import Board from "@/app/story/Board";
import "@/app/story/story.css";

export const metadata: Metadata = {
  title: "分镜本",
  description: "《大肥鱼异闻录》第一季分镜本（制作资料，按 v4 剧情）。",
};

export default function Storyboard() {
  return <Board />;
}
