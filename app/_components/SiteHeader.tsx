import Image from "next/image";
import Link from "next/link";

const NAV = [
  { href: "/#services", label: "事業内容" },
  { href: "/rpo", label: "採用代行" },
  { href: "/#about", label: "会社概要" },
  { href: "/#contact", label: "お問い合わせ" },
];

export function SiteHeader() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-sm border-b border-gray-100">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between overflow-visible">
        <Link href="/">
          <Image
            src="/kanata-logo-horizontal.png"
            alt="株式会社kanata"
            width={1536}
            height={1024}
            className="h-10 w-auto object-contain"
          />
        </Link>
        <nav className="hidden md:flex items-center gap-8 text-sm text-gray-600">
          {NAV.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-gray-900 transition-colors">
              {item.label}
            </Link>
          ))}
        </nav>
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
          width={1536}
          height={1024}
          className="h-10 w-auto object-contain brightness-0 invert"
        />
        <p className="text-xs">© 2026 株式会社kanata. All rights reserved.</p>
        <nav className="flex gap-6 text-xs">
          {NAV.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-white transition-colors">
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
