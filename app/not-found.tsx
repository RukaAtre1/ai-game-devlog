import Link from "next/link";
import Mascot from "@/components/Mascot";

export default function NotFound() {
  return (
    <section className="page center">
      <Mascot pose="oops" size={180} />
      <p className="eyebrow">404</p>
      <h1>糟糕，这一页被偷走了！</h1>
      <p className="lead">大肥鱼找遍了涩谷也没找到它。<Link href="/">回到首页</Link></p>
    </section>
  );
}
