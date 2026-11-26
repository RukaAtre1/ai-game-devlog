import Link from "next/link";

export default function NotFound() {
  return (
    <section className="page">
      <p className="eyebrow">404</p>
      <h1>这里什么都没有被偷走</h1>
      <p className="lead">页面不存在。<Link href="/">回到首页</Link></p>
    </section>
  );
}
