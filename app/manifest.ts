import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "途派熊两轮租赁运营平台",
    short_name: "途派熊",
    description: "连接门店、车辆与资产，共建两轮租赁新生态。",
    start_url: "/",
    display: "standalone",
    background_color: "#081310",
    theme_color: "#1fd99a",
    lang: "zh-CN",
    icons: [
      {
        src: "/icon.png",
        sizes: "512x512",
        type: "image/png"
      }
    ]
  };
}
