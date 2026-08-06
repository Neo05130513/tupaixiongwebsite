export const siteConfig = {
  name: "途派熊",
  jointBrand: "小嘿象",
  title: "途派熊｜两轮电动车租赁运营平台",
  description:
    "途派熊联合小嘿象，连接门店、车辆与资产，提供线上获客、订单分发、车辆运营、维修管理和透明结算服务。",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  merchantLoginUrl:
    process.env.NEXT_PUBLIC_MERCHANT_LOGIN_URL || "/apply",
  phone: process.env.NEXT_PUBLIC_CONTACT_PHONE || "",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || ""
} as const;

export const mainNavigation = [
  { label: "首页", href: "/" },
  { label: "合作方案", href: "/cooperation" },
  { label: "运营实力", href: "/strength" },
  { label: "关于我们", href: "/about" }
] as const;

export const cooperationNavigation = [
  {
    label: "门店合作",
    description: "有门店、有服务能力，拓展租赁业务",
    href: "/cooperation#store"
  },
  {
    label: "车辆托管",
    description: "盘活闲置及低效运营车辆",
    href: "/cooperation#vehicle"
  },
  {
    label: "资产合作",
    description: "参与车辆资产的真实运营",
    href: "/cooperation#asset"
  }
] as const;
