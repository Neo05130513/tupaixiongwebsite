import type { Metadata } from "next";
import {
  Bike,
  ClipboardCheck,
  MapPinCheck,
  ShieldCheck,
  Store,
  Wrench
} from "lucide-react";
import { FinalCtaSection } from "@/components/home-sections";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";

export const metadata: Metadata = {
  title: "合作方案",
  description:
    "途派熊为门店、车辆商家及车辆资产合作伙伴提供匹配的两轮电动车租赁运营方案。"
};

const panels = [
  {
    id: "store",
    eyebrow: "门店合作",
    title: "有门店，也能开展租赁业务",
    description:
      "适合具备维修、销售或本地服务能力，但缺少车辆、订单或租赁运营经验的线下门店。",
    items: [
      ["线上订单", "平台通过本地生活和内容渠道获取订单，并匹配合适门店。"],
      ["车辆资源", "根据区域和门店条件匹配可运营车辆，降低门店前期压力。"],
      ["交付标准", "提供核销、验车、交付、回收和异常处理标准。"],
      ["服务收入", "门店通过交付、运营、维修和增值服务参与合作。"]
    ]
  },
  {
    id: "vehicle",
    eyebrow: "车辆托管",
    title: "让车辆进入更大的门店网络",
    description:
      "适合已经拥有车辆，但出租效率不高、缺少线上流量或跨区域服务能力的车辆商家。",
    items: [
      ["车辆建档", "记录权属、型号、状态、维修和运营过程。"],
      ["门店匹配", "根据区域需求和服务能力匹配运营门店。"],
      ["状态追踪", "查看车辆上线、交付、归还、维修和调拨状态。"],
      ["对账结算", "围绕订单和车辆形成清晰、可追踪的结算依据。"]
    ]
  },
  {
    id: "asset",
    eyebrow: "资产合作",
    title: "让车辆资产被持续看见和管理",
    description:
      "适合能够提供车辆、采购资源或车辆资产，希望参与真实租赁场景运营的合作伙伴。",
    items: [
      ["区域评估", "结合门店覆盖、订单需求和服务条件评估投放区域。"],
      ["车辆选型", "围绕目标场景、运营周期和维修能力确定车辆方案。"],
      ["运营台账", "以车辆为单位记录投放、订单、维修和退出过程。"],
      ["风险管理", "建立车辆准入、保险、异常处置和退出机制。"]
    ]
  }
];

export default function CooperationPage() {
  return (
    <main>
      <PageHero
        eyebrow="合作方案"
        title="资源不同，"
        accent="都能进入运营"
        description="途派熊不使用单一加盟模板，而是根据门店能力、车辆情况和资产诉求匹配合作方式。"
      />

      <section className="content-section content-section--soft">
        <div className="container detail-stack">
          {panels.map((panel) => (
            <article className="detail-panel" id={panel.id} key={panel.id}>
              <div className="detail-panel__intro">
                <span>{panel.eyebrow}</span>
                <h2>{panel.title}</h2>
                <p>{panel.description}</p>
              </div>
              <div className="detail-panel__items">
                {panel.items.map(([title, description]) => (
                  <article key={title}>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </article>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="content-section">
        <div className="container">
          <SectionHeading
            eyebrow="合作准入"
            title="先评估能不能长期运营，再决定怎么合作"
            description="平台根据区域需求、门店条件、车辆状态和服务能力进行审核，避免只签约、不运营。"
          />
          <div className="capability-grid">
            {[
              [Store, "门店条件", "具备固定经营场地、人员和基本用户服务能力。"],
              [Wrench, "维修能力", "能够完成日常检查或具备稳定的维修协作资源。"],
              [Bike, "车辆条件", "车辆来源清晰，车型、属性及资料符合运营要求。"],
              [ClipboardCheck, "运营执行", "能够按照平台标准完成核销、交付和记录。"],
              [MapPinCheck, "区域需求", "所在区域具备相应订单需求和门店网络价值。"],
              [ShieldCheck, "合规意识", "不接受解除限速、牌照不符等违规运营方式。"]
            ].map(([Icon, title, description]) => {
              const ItemIcon = Icon as typeof Store;
              return (
                <article key={String(title)}>
                  <ItemIcon size={24} />
                  <h3>{String(title)}</h3>
                  <p>{String(description)}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="content-section content-section--soft">
        <div className="container">
          <SectionHeading
            eyebrow="常见问题"
            title="合作前，你可能还关心这些问题"
            align="center"
          />
          <div className="faq-list">
            {[
              [
                "有维修门店但没有车辆，可以合作吗？",
                "可以。平台会结合城市、区域需求、门店场地和服务能力评估车辆匹配方案，具体以审核后的合作方案为准。"
              ],
              [
                "有车辆但没有门店，如何进入平台？",
                "车辆审核通过后，可根据运营区域匹配途派熊及小嘿象联合运营网络中的服务门店。"
              ],
              [
                "资产合作是否承诺固定收益？",
                "不承诺保本、固定回报或零风险。合作以真实车辆运营、双方尽调和正式合同约定为依据。"
              ],
              [
                "合作后通过什么系统查看经营情况？",
                "已合作商家通过商家运营平台查看权限范围内的订单、车辆、维修和结算信息。"
              ]
            ].map(([question, answer]) => (
              <details key={question}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </main>
  );
}
