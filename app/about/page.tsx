import type { Metadata } from "next";
import { ArrowRight, Handshake } from "lucide-react";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";

export const metadata: Metadata = {
  title: "关于我们",
  description:
    "途派熊致力于连接两轮电动车车辆资源、线下门店与资产合作伙伴，小嘿象是途派熊的联合运营品牌。"
};

export default function AboutPage() {
  return (
    <main>
      <PageHero
        eyebrow="关于途派熊"
        title="让分散资源，"
        accent="形成运营网络"
        description="我们相信，两轮租赁的价值不只来自车辆，更来自持续获客、可靠交付和长期服务。"
      />

      <section className="content-section">
        <div className="container">
          <SectionHeading
            eyebrow="我们的愿景"
            title="共建可信赖的两轮租赁新生态"
            description="让车辆拥有更高效的使用方式，让线下门店拥有新的服务能力，让每一份车辆资产都能被清楚管理。"
          />
          <div className="values-grid">
            {[
              ["01", "真实运营", "所有平台能力都要经得起真实订单和门店服务验证。"],
              ["02", "长期合作", "通过清晰责任和透明对账建立可持续合作关系。"],
              ["03", "合规安全", "不以违规车辆和高风险运营换取短期增长。"],
              ["04", "服务门店", "让门店成为运营网络中的服务节点，而非被动履约工具。"]
            ].map(([number, title, description]) => (
              <article key={number}>
                <span>{number}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="content-section content-section--soft">
        <div className="container">
          <SectionHeading
            eyebrow="品牌架构"
            title="平台与门店品牌，各自专注又彼此协同"
          />
          <div className="brand-architecture">
            <article className="brand-architecture__card">
              <span>核心平台品牌</span>
              <h2>途派熊</h2>
              <p>连接车辆、门店、订单和资产合作方，提供统一运营及数字化能力。</p>
            </article>
            <div className="brand-architecture__join">
              <Handshake size={28} />
            </div>
            <article className="brand-architecture__card">
              <span>联合运营品牌</span>
              <h2>小嘿象</h2>
              <p>承接真实线下租赁门店、到店交付、维修及用户服务场景。</p>
            </article>
          </div>
        </div>
      </section>

      <section className="content-section">
        <div className="container about-contact">
          <div>
            <span className="eyebrow">全国运营中心 · 郑州</span>
            <h2>从郑州出发，连接全国门店网络</h2>
          </div>
          <Link className="button button--dark button--large" href="/apply">
            成为合作伙伴
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}
