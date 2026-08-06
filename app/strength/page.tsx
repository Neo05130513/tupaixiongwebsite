import type { Metadata } from "next";
import {
  Activity,
  BadgeCheck,
  Boxes,
  ChartSpline,
  ClipboardList,
  Handshake,
  Map,
  Network,
  ScanLine,
  ShieldCheck,
  Store,
  Wrench
} from "lucide-react";
import { FinalCtaSection } from "@/components/home-sections";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";

export const metadata: Metadata = {
  title: "运营实力",
  description:
    "了解途派熊在全国运营网络、线上获客、门店履约、车辆管理、维修服务、数据结算和合规风控方面的能力。"
};

export default function StrengthPage() {
  const strengths = [
    [Map, "全国运营网络", "连接不同城市的门店、车辆和订单，让区域资源能够进入统一运营。"],
    [Network, "订单分发调度", "按照区域、车型、门店状态和服务能力匹配订单与履约资源。"],
    [ScanLine, "标准核销交付", "统一订单核验、车辆检查、交付确认、回收和异常上报流程。"],
    [Boxes, "车辆全程管理", "对车辆上线、交付、归还、维修、调拨及退出过程进行记录。"],
    [Wrench, "维修服务网络", "依托线下门店完成巡检、维修、复检和车辆再次上线。"],
    [ChartSpline, "数据与结算", "形成订单、车辆、门店和合作方之间可追踪的经营与结算依据。"]
  ];

  return (
    <main>
      <PageHero
        eyebrow="运营实力"
        title="系统连接资源，"
        accent="门店完成服务"
        description="途派熊把线上订单、线下门店和车辆全生命周期连接起来，小嘿象持续验证真实履约能力。"
      />

      <section className="content-section content-section--soft">
        <div className="container">
          <SectionHeading
            eyebrow="六项核心能力"
            title="从一笔订单，到一辆车的完整运营"
            description="平台能力不是一个孤立后台，而是贯穿获客、核销、交付、维修、调拨和结算的经营基础设施。"
          />
          <div className="strength-grid">
            {strengths.map(([Icon, title, description], index) => {
              const CardIcon = Icon as typeof Map;
              return (
                <article className="strength-card" key={String(title)}>
                  <CardIcon size={28} />
                  <span>CAPABILITY {String(index + 1).padStart(2, "0")}</span>
                  <h2>{String(title)}</h2>
                  <p>{String(description)}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="content-section" id="joint-brand">
        <div className="container">
          <SectionHeading
            eyebrow="联合运营品牌"
            title="途派熊负责连接，小嘿象负责把服务落到门店"
            description="一个平台与一个真实门店品牌协同，让运营能力既能被系统管理，也能在用户交付现场持续验证。"
          />
          <div className="brand-architecture">
            <article className="brand-architecture__card">
              <span>PLATFORM</span>
              <h2>途派熊</h2>
              <p>
                负责合作拓展、订单运营、车辆管理、系统能力、经营数据和多方结算。
              </p>
            </article>
            <div className="brand-architecture__join">
              <Handshake size={28} />
            </div>
            <article className="brand-architecture__card">
              <span>JOINT OPERATION BRAND</span>
              <h2>小嘿象</h2>
              <p>
                承接真实门店、到店核销、车辆交付、用户服务、维修及本地运营。
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="content-section content-section--soft">
        <div className="container">
          <SectionHeading
            eyebrow="车辆全生命周期"
            title="车辆每一次状态变化，都进入运营记录"
          />
          <div className="operating-loop operating-loop--light">
            {[
              [ClipboardList, "审核建档"],
              [BadgeCheck, "车辆上线"],
              [Store, "门店交付"],
              [Activity, "租期运营"],
              [Wrench, "检查维修"]
            ].map(([Icon, title], index) => {
              const StepIcon = Icon as typeof ClipboardList;
              return (
                <div className="operating-loop__step" key={String(title)}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <StepIcon size={24} />
                  <h3>{String(title)}</h3>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="content-section" id="compliance">
        <div className="container compliance-grid">
          <div>
            <SectionHeading
              eyebrow="合规与风控"
              title="把安全合规放在订单之前"
              description="车辆能够被运营之前，先确认车辆属性、权属资料和基础状态；运营过程中持续记录交付、维修和异常处置。"
            />
          </div>
          <div className="compliance-list">
            {[
              [ShieldCheck, "拒绝违规改装", "不接受解除限速、属性与牌照不匹配的运营方式。"],
              [ClipboardList, "一车一档", "车辆权属、交付、维修、事故和退出形成完整记录。"],
              [Store, "门店准入", "审核经营场地、服务人员和基本履约能力。"],
              [Activity, "异常闭环", "异常上报、车辆下架、维修复检和重新上线形成闭环。"]
            ].map(([Icon, title, description]) => {
              const RiskIcon = Icon as typeof ShieldCheck;
              return (
                <article key={String(title)}>
                  <RiskIcon size={23} />
                  <div>
                    <h3>{String(title)}</h3>
                    <p>{String(description)}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </main>
  );
}
