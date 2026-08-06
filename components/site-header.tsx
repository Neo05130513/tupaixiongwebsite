"use client";

import Link from "next/link";
import { ChevronDown, LogIn, Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { BrandLogo } from "@/components/brand-logo";
import {
  cooperationNavigation,
  mainNavigation,
  siteConfig
} from "@/lib/site";

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [cooperationOpen, setCooperationOpen] = useState(false);

  const closeMenus = () => {
    setMenuOpen(false);
    setCooperationOpen(false);
  };

  return (
    <header className="site-header">
      <div className="site-header__inner container">
        <BrandLogo />

        <nav className="desktop-nav" aria-label="主导航">
          {mainNavigation.map((item) => {
            if (item.label === "合作方案") {
              return (
                <div className="nav-dropdown" key={item.href}>
                  <Link
                    className={
                      pathname.startsWith("/cooperation")
                        ? "nav-link is-active"
                        : "nav-link"
                    }
                    href={item.href}
                  >
                    {item.label}
                    <ChevronDown size={15} aria-hidden="true" />
                  </Link>
                  <div className="nav-dropdown__panel">
                    {cooperationNavigation.map((subItem) => (
                      <Link
                        href={subItem.href}
                        key={subItem.href}
                        className="nav-dropdown__item"
                      >
                        <strong>{subItem.label}</strong>
                        <span>{subItem.description}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              );
            }

            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                className={isActive ? "nav-link is-active" : "nav-link"}
                href={item.href}
                key={item.href}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="site-header__actions">
          <a
            className="merchant-login"
            href={siteConfig.merchantLoginUrl}
            rel="noreferrer"
          >
            <LogIn size={16} aria-hidden="true" />
            商家登录
          </a>
          <Link className="button button--primary button--small" href="/apply">
            申请合作
          </Link>
        </div>

        <button
          type="button"
          className="mobile-menu-button"
          aria-label={menuOpen ? "关闭导航" : "打开导航"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {menuOpen && (
        <div className="mobile-nav">
          <nav className="container" aria-label="移动端导航">
            <Link href="/" onClick={closeMenus}>
              首页
            </Link>
            <button
              type="button"
              onClick={() => setCooperationOpen((open) => !open)}
              aria-expanded={cooperationOpen}
            >
              合作方案
              <ChevronDown size={16} />
            </button>
            {cooperationOpen && (
              <div className="mobile-nav__sub">
                {cooperationNavigation.map((item) => (
                  <Link href={item.href} key={item.href} onClick={closeMenus}>
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
            <Link href="/strength" onClick={closeMenus}>
              运营实力
            </Link>
            <Link href="/about" onClick={closeMenus}>
              关于我们
            </Link>
            <a href={siteConfig.merchantLoginUrl} onClick={closeMenus}>
              商家登录
            </a>
            <Link
              className="button button--primary"
              href="/apply"
              onClick={closeMenus}
            >
              申请合作
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
