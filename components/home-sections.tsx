import Link from "next/link";
import {
  Activity,
  ArrowRight,
  BadgeCheck,
  Bike,
  Boxes,
  ChartNoAxesCombined,
  CircleDollarSign,
  ClipboardCheck,
  Handshake,
  MapPinned,
  Network,
  ScanLine,
  ShieldCheck,
  Store,
  Wrench
} from "lucide-react";
import { SectionHeading } from "@/components/section-heading";

const cooperationCards = [
  {
    id: "store",
    icon: Store,
    eyebrow: "我有门店",
    title: "把服务能力变成新业务",
    description:
      "平台提供订单、车辆资源和标准化运营支持，门店完成交付、回收、巡检与维修。",
    bullets: ["订单与流量支持", "标准交付流程", "维修服务增量"],
    href: "/cooperation#store"
  },
  {
    id: "vehicle",
    icon: Bike,
    eyebrow: "我有车辆",
    title: "让闲置车辆进入运营网络",
    description:
      "统一上线、匹配门店、跟踪车况与结算，提升车辆的运营效率和可视化程度。",
    bullets: ["车辆数字化建档", "跨门店匹配", "状态与结算可查"],
    href: "/cooperation#vehicle"
  },
  {
    id: "asset",
    icon: CircleDollarSign,
    eyebrow: "我有资产",
    title: "参与真实车辆资产运营",
    description:
      "围绕车辆投放、门店匹配、维修管理和退出处置，建立透明的资产运营过程。",
    bullets: ["车辆级运营台账", "投放区域评估", "全生命周期管理"],
    href: "/cooperation#asset"
  }
];

const capabilities = [
  {
    icon: MapPinned,
    title: "本地生活获客",
    description: "连接内容、团购与本地渠道，让订单进入匹配的线下门店。"
  },
  {
    icon: Network,
    title: "订单智能分发",
    description: "根据区域、车型和门店服务能力进行订单匹配与运营调度。"
  },
  {
    icon: ScanLine,
    title: "标准核销交付",
    description: "统一核验、验车、交付和回收流程，降低履约差异。"
  },
  {
    icon: Boxes,
    title: "车辆数字管理",
    description: "建立车辆档案，持续记录上线、调拨、维修和退出状态。"
  },
  {
    icon: Wrench,
    title: "租后维修服务",
    description: "连接门店维修能力，对车辆检查、维修和复检进行留痕。"
  },
  {
    icon: ChartNoAxesCombined,
    title: "透明对账结算",
    description: "围绕订单、车辆和合作角色形成可追踪的对账依据。"
  }
];

export function CooperationSection() {
  return (
    <section className="section section--paper" id="cooperation">
      <div className="container">
        <SectionHeading
          eyebrow="三种资源，一张网络"
          title="你拥有的资源，都能找到运营位置"
          description="途派熊根据门店能力、车辆状态和资产诉求匹配合作方式，让合作从资源投入走向持续运营。"
        />
        <div className="cooperation-grid">
          {cooperationCards.map((card, index) => {
            const Icon = card.icon;
            return (
              <article className="cooperation-card" key={card.id}>
                <div className="cooperation-card__number">
                  0{index + 1}
                </div>
                <div className="cooperation-card__icon">
                  <Icon size={24} />
                </div>
                <span>{card.eyebrow}</span>
                <h3>{card.title}</h3>
                <p>{card.description}</p>
                <ul>
                  {card.bullets.map((bullet) => (
                    <li key={bullet}>
                      <BadgeCheck size={16} />
                      {bullet}
                    </li>
                  ))}
                </ul>
                <Link href={card.href}>
                  查看合作方式
                  <ArrowRight size={17} />
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function OperatingLoopSection() {
  const steps = [
    ["资源进入", "门店、车辆或资产通过审核进入平台"],
    ["平台运营", "车辆建档、订单获客与区域匹配"],
    ["门店履约", "到店核销、验车与车辆交付"],
    ["租后服务", "续租、归还、巡检、维修与调拨"],
    ["数据结算", "形成车辆、订单与合作方对账依据"]
  ];

  return (
    <section className="section section--dark">
      <div className="container">
        <SectionHeading
          eyebrow="运营闭环"
          title="不是把车交出去，而是让运营持续发生"
          description="从资源进入到再次上线，途派熊把分散的经营动作连接成可追踪的完整链路。"
          inverted
        />
        <div className="operating-loop">
          {steps.map(([title, description], index) => (
            <div className="operating-loop__step" key={title}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function JointBrandSection() {
  return (
    <section className="section section--mint">
      <div className="container joint-brand">
        <div className="joint-brand__copy">
          <span className="eyebrow">联合运营品牌 · 小嘿象</span>
          <h2>平台能力，来自真实门店网络的持续验证</h2>
          <p>
            小嘿象承接租赁门店、到店交付和租后服务场景。途派熊把这些真实经营动作沉淀为可复制的获客、履约、维修和车辆管理能力。
          </p>
          <Link className="text-link" href="/strength#joint-brand">
            了解联合运营网络
            <ArrowRight size={17} />
          </Link>
        </div>
        <div className="joint-brand__diagram" aria-label="途派熊与小嘿象协同关系">
          <div>
            <strong>途派熊</strong>
            <span>平台运营</span>
          </div>
          <Handshake size={36} />
          <div>
            <strong>小嘿象</strong>
            <span>门店履约</span>
          </div>
          <p>订单 · 车辆 · 服务 · 数据</p>
        </div>
      </div>
    </section>
  );
}

export function CapabilitiesSection() {
  return (
    <section className="section section--paper">
      <div className="container">
        <SectionHeading
          eyebrow="平台能力"
          title="一套系统，连接经营的每一个动作"
          description="让合作门店看得懂订单，让车辆商家看得到车况，让资产合作方看得清运营过程。"
        />
        <div className="capability-grid">
          {capabilities.map((capability) => {
            const Icon = capability.icon;
            return (
              <article key={capability.title}>
                <Icon size={24} />
                <h3>{capability.title}</h3>
                <p>{capability.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function ComplianceSection() {
  return (
    <section className="section compliance-section">
      <div className="container compliance-grid">
        <div>
          <SectionHeading
            eyebrow="合规与风控"
            title="每一辆车有档案，每一次经营有依据"
            description="平台将车辆权属、合规检查、交付、维修、事故与退出记录纳入统一运营流程。"
          />
          <Link className="button button--dark" href="/strength#compliance">
            查看风控体系
          </Link>
        </div>
        <div className="compliance-list">
          {[
            [ShieldCheck, "车辆准入", "车型、属性、权属及相关资料审核"],
            [ClipboardCheck, "一车一档", "上线、交付、维修、调拨和退出全程记录"],
            [Activity, "异常处置", "异常车辆下架、复检和问题闭环"],
            [BadgeCheck, "门店标准", "准入审核、服务培训和持续巡检"]
          ].map(([Icon, title, description]) => {
            const IconComponent = Icon as typeof ShieldCheck;
            return (
              <article key={String(title)}>
                <IconComponent size={23} />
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
  );
}

export function FinalCtaSection() {
  return (
    <section className="final-cta">
      <div className="container final-cta__inner">
        <div>
          <span className="eyebrow eyebrow--dark">加入途派熊运营网络</span>
          <h2>让你拥有的资源，进入持续运营</h2>
        </div>
        <Link className="button button--light button--large" href="/apply">
          申请合作
          <ArrowRight size={18} />
        </Link>
      </div>
    </section>
  );
}
