import { ImageResponse } from "next/og";

export const alt = "途派熊｜让车辆流动，让门店增长";
export const size = {
  width: 1200,
  height: 630
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "70px 78px",
          color: "#ffffff",
          background:
            "radial-gradient(circle at 78% 25%, rgba(31,217,154,.35), transparent 34%), linear-gradient(135deg, #07120f, #123b2e)"
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            fontSize: 28,
            letterSpacing: "0.12em"
          }}
        >
          途派熊
          <span style={{ color: "#43f0b7", marginLeft: 18, fontSize: 18 }}>
            × 联合运营品牌小嘿象
          </span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontSize: 82,
              fontWeight: 800,
              letterSpacing: "-0.06em"
            }}
          >
            让车辆流动
          </div>
          <div
            style={{
              display: "flex",
              color: "#43f0b7",
              fontSize: 82,
              fontWeight: 800,
              letterSpacing: "-0.06em"
            }}
          >
            让门店增长
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 28,
              color: "rgba(255,255,255,.68)",
              fontSize: 25
            }}
          >
            连接门店、车辆与资产，共建两轮租赁新生态。
          </div>
        </div>
      </div>
    ),
    size
  );
}
