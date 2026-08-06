import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "隐私政策",
  description: "途派熊官网隐私政策与合作申请信息处理说明。"
};

export default function PrivacyPage() {
  return (
    <main>
      <article className="container privacy-content">
        <span className="eyebrow">Privacy Policy</span>
        <h1>隐私政策</h1>
        <p>更新日期：2026年7月29日</p>

        <h2>一、我们收集的信息</h2>
        <p>
          当你提交合作申请时，我们可能收集联系人姓名、联系电话、所在城市、门店情况、车辆情况和合作意向等必要信息。
        </p>

        <h2>二、信息使用目的</h2>
        <p>
          上述信息仅用于审核合作条件、联系申请人、制定合作方案、提供后续服务及履行法律法规要求。
        </p>

        <h2>三、信息保护</h2>
        <p>
          我们采取合理的技术和管理措施保护合作申请信息，限制无关人员访问，不公开展示申请人的个人信息。
        </p>

        <h2>四、信息共享</h2>
        <p>
          除获得授权、履行合作所必需或法律法规另有要求外，我们不会向无关第三方出售或披露申请信息。
        </p>

        <h2>五、联系我们</h2>
        <p>
          如需查询、更正或删除你提交的信息，请通过官网公布的联系方式与途派熊联系。
        </p>
      </article>
    </main>
  );
}
