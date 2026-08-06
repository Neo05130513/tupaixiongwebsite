import type { Metadata } from "next";
import { LeadForm } from "@/components/lead-form";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "申请合作",
  description: "提交门店合作、车辆托管或车辆资产合作申请。"
};

type ApplyPageProps = {
  searchParams: Promise<{ type?: string }>;
};

export default async function ApplyPage({ searchParams }: ApplyPageProps) {
  const params = await searchParams;
  const requestedType = ["store", "vehicle", "asset"].includes(
    params.type || ""
  )
    ? (params.type as "store" | "vehicle" | "asset")
    : "store";

  return (
    <main>
      <PageHero
        eyebrow="申请合作"
        title="告诉我们，"
        accent="你拥有的资源"
        description="选择合作身份并提交基本资料，途派熊合作团队将在审核后与你联系。"
      />
      <section className="content-section content-section--soft">
        <div className="container">
          <LeadForm initialType={requestedType} />
        </div>
      </section>
    </main>
  );
}
