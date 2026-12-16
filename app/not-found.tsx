import Link from "next/link";
import Avatar from "@/components/Avatar";

export default function NotFound() {
  return (
    <section className="page center">
      <Avatar size={140} mood="oops" />
      <p className="eyebrow">404</p>
      <h1 className="glitch" data-text="这一页被偷走了！">这一页被偷走了！</h1>
      <p className="lead">大肥鱼找遍了整座城也没找到它。</p>
      <Link href="/" className="btn primary"><span>▶ 回首页</span><small>这一页不在了</small></Link>
    </section>
  );
}
