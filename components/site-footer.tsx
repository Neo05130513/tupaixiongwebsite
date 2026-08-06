import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { BrandLogo } from "@/components/brand-logo";
import { cooperationNavigation, mainNavigation, siteConfig } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__top">
        <div className="site-footer__brand">
          <BrandLogo />
          <p>
            连接门店、车辆与资产，
            <br />
            共建可信赖的两轮租赁运营网络。
          </p>
          <span className="joint-brand-pill">联合运营品牌 · 小嘿象</span>
        </div>

        <div className="site-footer__links">
          <div>
            <strong>网站导航</strong>
            {mainNavigation.map((item) => (
              <Link href={item.href} key={item.href}>
                {item.label}
              </Link>
            ))}
          </div>
          <div>
            <strong>合作方案</strong>
            {cooperationNavigation.map((item) => (
              <Link href={item.href} key={item.href}>
                {item.label}
              </Link>
            ))}
          </div>
          <div>
            <strong>联系途派熊</strong>
            {siteConfig.phone && (
              <a href={"tel:" + siteConfig.phone}>
                <Phone size={15} />
                {siteConfig.phone}
              </a>
            )}
            {siteConfig.email && (
              <a href={"mailto:" + siteConfig.email}>
                <Mail size={15} />
                {siteConfig.email}
              </a>
            )}
            <span>
              <MapPin size={15} />
              全国运营中心 · 郑州
            </span>
            <Link href="/apply">
              <ArrowUpRight size={15} />
              在线申请合作
            </Link>
          </div>
        </div>

        <Link className="footer-apply" href="/apply">
          <span>开始合作</span>
          <ArrowUpRight size={22} />
        </Link>
      </div>

      <div className="container site-footer__bottom">
        <span>© 2026 途派熊. All rights reserved.</span>
        <div>
          <Link href="/privacy">隐私政策</Link>
          <span>网站经营数据以实际统计口径为准</span>
        </div>
      </div>
    </footer>
  );
}
