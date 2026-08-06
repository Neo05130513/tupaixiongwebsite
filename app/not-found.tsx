import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found">
      <span>404</span>
      <h1>没有找到这个页面</h1>
      <p>页面可能已调整，返回首页继续了解途派熊。</p>
      <Link className="button button--primary" href="/">
        返回首页
      </Link>
    </main>
  );
}
