import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import { OperationsNetwork } from "@/components/operations-network";

export function HomeHero() {
  return (
    <section className="home-hero">
      <div className="home-hero__grid" aria-hidden="true" />
      <div className="container home-hero__content">
        <div className="home-hero__copy">
          <span className="hero-brand-pill">
            途派熊
            <i />
            联合运营品牌小嘿象
          </span>
          <h1>
            让车辆流动
            <em>让门店增长</em>
          </h1>
          <p>连接门店、车辆与资产，共建两轮租赁新生态。</p>
          <div className="home-hero__actions">
            <Link className="button button--primary button--large" href="/apply">
              申请合作
              <ArrowRight size={18} />
            </Link>
            <Link className="hero-secondary-link" href="/strength">
              了解平台
              <ChevronRight size={17} />
            </Link>
          </div>
          <div className="hero-resource-links">
            <Link href="/cooperation#store">门店合作</Link>
            <Link href="/cooperation#vehicle">车辆托管</Link>
            <Link href="/cooperation#asset">资产合作</Link>
          </div>
        </div>

        <OperationsNetwork />
      </div>
    </section>
  );
}
