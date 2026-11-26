import Link from "next/link";
import Avatar from "@/components/Avatar";

export default function NotFound() {
  return (
    <section className="page center">
      <Avatar size={140} mood="oops" />
      <p className="eyebrow">ERROR 404</p>
      <h1 className="glitch" data-text="这一页被偷走了！">这一页被偷走了！</h1>
      <p className="lead">大肥鱼找遍了整座城也没找到它。</p>
      <Link href="/" className="btn primary"><span>▶ CONTINUE</span><small>回到首页</small></Link>
    </section>
  );
}
