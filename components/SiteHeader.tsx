"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { assetPath } from "@/lib/asset-path";
import { NAV_ITEMS, SITE_NAME } from "@/lib/site";

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="site-header">
      <Link href="/" className="site-header__brand">
        <Image
          src={assetPath("/images/logo.jpg")}
          alt=""
          width={48}
          height={60}
          className="site-header__logo"
          priority
        />
        <span className="site-header__title">{SITE_NAME}</span>
      </Link>
      <nav aria-label="Main navigation">
        <ul className="site-nav">
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={isActive ? "is-active" : undefined}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
