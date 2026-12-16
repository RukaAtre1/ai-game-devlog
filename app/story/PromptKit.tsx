"use client";
import { useRef, useState } from "react";

const tasks = ["广播室 · 敲两下", "教室与列车", "怪盗半面具", "回潮街双站", "自选分镜"];
const stages = ["首轮建模", "独立盲审", "局部返修", "可选成片"];
const sheets = [9,1,10,10];

export default function PromptKit({book}:{book:string}){
  const [task,setTask]=useState(3);
  const [stage,setStage]=useState(0);
  const [status,setStatus]=useState("");
  const box=useRef<HTMLTextAreaElement>(null);
  const sections=book.split(/^## /m);
  const card=sections[task+2].trim();
  const prompt=stage===0 ? sections[1].slice(sections[1].indexOf("\n")).trim()+"\n\n"+card :
    sections[stage+6].trim()+(stage===1?"\n\n"+card:"");
  async function copy(){
    try{await navigator.clipboard.writeText(prompt);setStatus("已复制 · "+stages[stage])}
    catch{box.current?.focus();box.current?.select();setStatus("已选中全文，请手动复制")}
  }
  return <section className="st-kit" id="prompts">
    <small>建模提示词　 /　 Blender + Three.js</small>
    <h2>一次只做一个镜头里的东西</h2>
    <p>第一轮只做开场追车。站在球场能看到车窗里的黄包，跳下去能落上车顶。远处城市先留白。</p>
    <div className="st-columns">
      <div>
        <label>选择任务　<select value={task} onChange={e=>{setTask(+e.target.value);setStatus("")}}>
          {tasks.map((t,i)=><option key={t} value={i}>{t}</option>)}</select></label>
        {task<4?<a href={"/story/reel-"+sheets[task]+".webp"} target="_blank" rel="noreferrer"><img src={"/story/reel-"+sheets[task]+".webp"} alt={tasks[task]+"四格参考图"}/></a>:<p>从<a href="/spec/storyboard#season">整季脉络</a>选镜，补上镜号、图片、动作和下一镜去向。</p>}
        <p>首轮含通用要求和一张任务卡。盲审另附匿名预览，返修只带上轮记录。最多改两轮，默认停在关键静帧。</p>
        <a href="/story/blender-prompts.md" download>下载完整提示词 .md ↓</a>
      </div>
      <div>
        <label>制作阶段　<select value={stage} onChange={e=>{setStage(+e.target.value);setStatus("")}}>
          {stages.map((s,i)=><option key={s} value={i}>{s}</option>)}</select></label>
        <textarea key={task+"-"+stage} ref={box} aria-label="可复制的提示词" readOnly value={prompt}/>
        <button className="st-mark" onClick={copy}>复制{stages[stage]}提示词</button>　<small role="status">{status}</small>
      </div>
    </div>
  </section>
}
