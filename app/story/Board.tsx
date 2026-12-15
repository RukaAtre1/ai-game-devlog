"use client";
import { useEffect, useRef, useState } from "react";
import { cuts, reels, numberOf as num } from "@/lib/story";
import Making from "./Making";

import PromptKit from "./PromptKit";

const hashes=["","#season","#making","#prompts"];
const pages = ["逐镜看", "整季脉络", "美术与制作", "建模提示词"];
type Note = { ok?: boolean; note?: string };
type Notes = Record<number,Note>;
const key="shibuya:story:v2";
const ending=cuts.length-4, last=cuts.length-1;
const actionFrames:Record<string,number>={"0:2":0,"3:3":1,"4:1":2,"5:2":3};
function Frame({index}:{index:number}){
  const {group,cell,name}=cuts[index];
  const sheet=reels[group].sheet;
  const patch=actionFrames[sheet+":"+cell];
  const tile=patch??cell;
  return <span role="img" aria-label={name} className="st-frame"
    style={{backgroundImage:"url(/story/reel-"+(patch===undefined?sheet:12)+".webp)",backgroundPosition:(tile%2)*100+"% "+Math.floor(tile/2)*100+"%"}}/>;
}

export default function Board({book}:{book:string}){
  const [tab,setTab]=useState(0);
  const [idx,setIdx]=useState(0);
  const [play,setPlay]=useState(false);
  const [branch,setBranch]=useState(ending);
  const [notes,setNotes]=useState<Notes>({});
  const [legacy,setLegacy]=useState("");
  const [saved,setSaved]=useState("仅存当前浏览器");
  const [message,setMessage]=useState("");
  const zoom=useRef<HTMLDialogElement>(null);
  const cut=cuts[idx], reel=reels[cut.group], note=notes[idx]||{};
  const nApproved=Object.values(notes).filter(n=>n.ok).length;
  function jump(n:number,auto=false){
    if(n<0 || n>=cuts.length){setPlay(false);return}
    if(!auto)setPlay(false);
    if(n>=ending && n<last)setBranch(n);
    setIdx(n);setTab(0);setMessage("");
    history.replaceState(null,"","#cut-"+num(n));
  }
  function review(delta:Note){
    const result={...notes,[idx]:{...note,...delta}};
    setNotes(result);setMessage("");
    try{localStorage.setItem(key,JSON.stringify(result));setSaved("已保存在本机")}
    catch{setSaved("无法保存，请导出批注")}
  }
  function report(){
    const lines=cuts.flatMap((c,i)=>{
      const e=notes[i];
      if(!e?.ok&&!e?.note?.trim())return [];
      return [num(i)+" "+c.name+"  "+(e.ok?"通过":"待修改")+"  "+(e.note||"")];
    });
    return ["大肥鱼异闻录 · 第一季分镜 v2",nApproved+" / "+cuts.length+" 镜通过。仅供评审，未授权建模。",...lines].join("\n");
  }
  function download(){
    const a=document.createElement("a");
    a.href=URL.createObjectURL(new Blob([report()],{type:"text/plain;charset=utf-8"}));
    a.download="第一季分镜批注.txt";a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
  }
  useEffect(()=>{
    try{setLegacy(localStorage.getItem("shibuya:story:v1")||"");setNotes(JSON.parse(localStorage.getItem(key)||"{}")||{})}catch{}
    const seek=()=>{window.scrollTo(0,0);const m=location.hash.match(/^#cut-(\d+)$/);if(m)jump(+m[1]-1);
      else {setPlay(false);setTab(Math.max(0,hashes.indexOf(location.hash)))}};
    seek();window.addEventListener("hashchange",seek);return ()=>window.removeEventListener("hashchange",seek);
  },[]);
  useEffect(()=>{
    if(!play)return;
    const next=idx===ending-1?branch:idx>=ending&&idx<last?last:idx+1;
    const t=setTimeout(()=>jump(next,true),cut.seconds*1000);
    return ()=>clearTimeout(t);
  },[play,idx,branch,cut.seconds]);
  useEffect(()=>{
    function keys(e:KeyboardEvent){
      if(tab!==0||e.ctrlKey||e.metaKey||e.altKey||(e.target as Element).closest("textarea,select,input"))return;
      if(e.key==="ArrowLeft")jump(idx-1);
      if(e.key==="ArrowRight")jump(idx+1);
    }
    window.addEventListener("keydown",keys);return ()=>window.removeEventListener("keydown",keys);
  },[idx,tab]);
  function open(n:number){
    jump(n);window.scrollTo({top:0,behavior:"instant"});
  }
  return <article className="st">
    <header className="st-head">
      <div><small>SHIBUYA NIGHT　 /　 VOL. 01　·　V2</small><h1>第一季分镜本</h1></div>
      <nav aria-label="分镜本视图">{pages.map((label,i)=>
        <button key={label} aria-pressed={tab===i} onClick={()=>{
          setTab(i);setPlay(false);history.replaceState(null,"",["#cut-"+num(idx),"#season","#making","#prompts"][i])
        }}>{label}</button>)}</nav>
    </header>
    {tab===0&&<>
      <div className="st-line">
        <select aria-label="选择场次" value={cut.group} onChange={e=>jump(+e.target.value*4)}>
          {reels.map((r,i)=><option value={i} key={r.code}>{r.code}　{r.name}</option>)}
        </select>
        <small>{reel.when}　 /　 {reel.location}</small>
      </div>
      <div className="st-spread">
        <div>
          <button className="st-focus" aria-label="放大当前分镜" onClick={()=>{setPlay(false);zoom.current?.showModal()}}>
            <Frame index={idx}/><span aria-hidden>⤢</span>
          </button>
          <div className="st-rail" aria-label="本场分镜">{reel.shots.map((s,i)=>{
            const n=cut.group*4+i;
            return <button key={n} aria-label={num(n)+" "+s[0]} aria-pressed={n===idx} onClick={()=>jump(n)}>
              <Frame index={n}/><small>{notes[n]?.ok?"✓ ":""}{num(n)}</small></button>
          })}</div>
          <div className="st-controls">
            <button disabled={!idx} onClick={()=>jump(idx-1)}>← 上一镜</button>
            <button className="st-play" onClick={()=>{if(idx===last)jump(0);setPlay(!play)}}>{play?"Ⅱ  暂停":idx===last?"↺  从头播放":"▶  连播"}</button>
            <button disabled={idx===last} onClick={()=>jump(idx+1)}>下一镜 →</button>
          </div>
        </div>
        <section className="st-text" aria-live="polite">
          <small>CUT {num(idx)} / {cuts.length}　·　{cut.seconds} 秒</small>
          <h2>{cut.name}</h2><p className="st-camera">{cut.camera}</p>
          <p>{cut.action}</p>
          <blockquote>{cut.sound}</blockquote>
          <h3>玩家此刻</h3><p>{cut.player}</p>
          <button className="st-next" onClick={()=>jump((cut.group+1)*4%cuts.length)}>{cut.group===reels.length-1?"返回序幕":"下一场　"+reels[cut.group+1].name} ↗</button>
        </section>
      </div>
      <div className="st-context"><p><b>{reel.name}　</b>{reel.premise}</p>
        {cut.cell===3&&<p>{reel.payoff}</p>}</div>
      <div className="st-settings"><span>静帧预演 · 图像与声音脚本，时长不含自由操作</span>
        <label>连播结局 <select value={branch} onChange={e=>setBranch(+e.target.value)}>{["同伴","宿敌","揭穿"].map((b,i)=><option value={ending+i} key={b}>{b}</option>)}</select></label>
        <button onClick={()=>{jump(0);setPlay(true)}}>从序幕开始 ▶</button>
      </div>
      <section className="st-review">
        <h3>第 {num(idx)} 镜批注　<small>{nApproved} / {cuts.length} 已通过</small></h3>
        <textarea aria-label="本镜批注" value={note.note||""} onFocus={()=>setPlay(false)} placeholder="例如，火车再晚两秒入画，先让人看清空座。"
          onChange={e=>review({note:e.target.value,ok:false})}/>
        <div><button className="st-mark" aria-pressed={!!note.ok} onClick={()=>{setPlay(false);review({ok:!note.ok})}}>{note.ok?"✓ 本镜已通过":"通过本镜"}</button>
        <button onClick={async()=>{try{await navigator.clipboard.writeText(report());setMessage("已复制全部批注")}catch{download();setMessage("已导出文本")}}}>复制全部批注</button>
        {legacy&&<a href={"data:application/json;charset=utf-8,"+encodeURIComponent(legacy)} download="分镜旧版批注-v1.json">导出旧版批注</a>}
        <button onClick={download}>导出文本 ↓</button><small role="status">{message||saved}</small></div>
      </section>
      <dialog ref={zoom} onClick={()=>zoom.current?.close()} aria-label="分镜大图"><Frame index={idx}/><button>关闭 ×</button></dialog>
    </>}
    {tab===1&&<section className="st-season">
      <h2>谁替暗潮投了降？</h2>
      <p>黑盒信托要接管全城广播。你的声音已经在每一座车站宣布投降，而你还站在楼顶。跳上末班车，把那段声音偷回来。</p>
      <p>鲸井澪（DeepSeek）要让各站能自己改错。克劳德（Claude）坚持所有版本都得有人签字负责。她们各赢了一仗，也都留下了不愿公开的记录。</p>
      <p><small>剧情草案 V2　 /　 十三场 · 五十二镜 · 三个结局　 /　 点击任一画面进入分镜</small></p>
      {reels.map((r,i)=><section key={r.code}>
        <small>{r.code}　{r.when}　 /　 {r.location}</small><h3>{r.name}</h3>
        <p>{r.premise}</p>
        <div className="st-rail">{r.shots.map(([name],j)=><button key={j} onClick={()=>open(i*4+j)}>
          <Frame index={i*4+j}/><span>{num(i*4+j)}　{name}</span></button>)}</div>
        <p className="st-coda">{r.payoff}</p>
      </section>)}
    </section>}
    {tab===2&&<Making/>}
    {tab===3&&<PromptKit book={book}/>}
  </article>
}
