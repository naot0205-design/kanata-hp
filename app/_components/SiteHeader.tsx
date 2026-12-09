import Image from "next/image";
import Link from "next/link";
import { MobileNav } from "./MobileNav";
import { PUBLISHED_PAGES } from "../_lib/site";

export type NavItem = { href: string; label: string; children?: { href: string; label: string }[] };

/** Service の下にまとめる各サービスのページ */
const SERVICE_PAGES = [
  ...(PUBLISHED_PAGES.rpo ? [{ href: "/rpo", label: "RPO（採用代行）" }] : []),
  ...(PUBLISHED_PAGES.folia ? [{ href: "/folia", label: "Agent SaaS（Folia）" }] : []),
];

const NAV: NavItem[] = [
  { href: "/#services", label: "Service", children: SERVICE_PAGES.length ? SERVICE_PAGES : undefined },
  ...(PUBLISHED_PAGES.about ? [{ href: "/about", label: "About us" }] : []),
  { href: "/#about", label: "Company" },
  { href: "/#contact", label: "Contact" },
];

/** フッター用：Service の下のページも同じ並びで横に出す */
const FLAT_NAV = NAV.flatMap((item) => [{ href: item.href, label: item.label }, ...(item.children ?? [])]);

/** 「Contact」だけボタンの形で目立たせる */
const CONTACT_HREF = "/#contact";

/** Service にマウスを乗せる（またはキーボードで移動する）と、各サービスへのリンクが開く */
function NavDropdown({ item }: { item: NavItem }) {
  return (
    <div className="group relative">
      <Link href={item.href} className="flex items-center gap-1 transition-opacity hover:opacity-60">
        {item.label}
        <svg className="h-3 w-3 transition-transform group-hover:rotate-180 group-focus-within:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </Link>
      <div className="invisible absolute left-1/2 top-full -translate-x-1/2 pt-4 opacity-0 transition-opacity duration-150 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
        <ul className="w-60 rounded-2xl bg-white p-2 shadow-xl ring-1 ring-gray-100">
          {item.children?.map((c) => (
            <li key={c.href}>
              <Link href={c.href} className="block rounded-xl px-4 py-3 text-[15px] transition-colors hover:bg-blue-50">
                {c.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function SiteHeader() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-sm border-b border-gray-100">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between overflow-visible">
        <Link href="/">
          <Image
            src="/kanata-logo-horizontal.png"
            alt="株式会社kanata"
            width={1133}
            height={342}
            className="h-10 w-auto object-contain"
          />
        </Link>
        <nav className="hidden md:flex items-center gap-6 lg:gap-10 text-[15px] lg:text-base text-[#040e55]">
          {NAV.map((item) =>
            item.href === CONTACT_HREF ? (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-full bg-[#040e55] px-7 py-2.5 text-white transition-colors hover:bg-blue-800 lg:px-10"
              >
                {item.label}
              </Link>
            ) : item.children ? (
              <NavDropdown key={item.href} item={item} />
            ) : (
              <Link key={item.href} href={item.href} className="transition-opacity hover:opacity-60">
                {item.label}
              </Link>
            ),
          )}
        </nav>
        <MobileNav items={NAV} />
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-gray-950 text-gray-400 py-10">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <Image
          src="/kanata-logo-horizontal.png"
          alt="株式会社kanata"
          width={1133}
          height={342}
          className="h-10 w-auto object-contain brightness-0 invert"
        />
        <p className="text-xs">© 2026 株式会社kanata. All rights reserved.</p>
        <nav className="flex flex-wrap justify-center gap-x-6 gap-y-3 text-xs">
          {[...FLAT_NAV, { href: "/privacy", label: "Privacy Policy" }].map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-white transition-colors">
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
