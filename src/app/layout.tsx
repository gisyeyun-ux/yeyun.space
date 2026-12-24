import { assetPath } from "@/content/assetPath";
import type { Metadata, Viewport } from "next";
import Link from "next/link";
import "./globals.css";
import CopyLink from "./CopyLink";
import { site } from "@/content/site";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || site.url),
  title: site.title,
  description: site.description,
  applicationName: site.name,
  icons: { icon: assetPath("/icon.svg"), apple: assetPath("/icon.svg") },
  authors: [{ name: site.name }],
  openGraph: {
    type: "website",
    locale: "zh_CN",
    url: process.env.NEXT_PUBLIC_SITE_URL || site.url,
    siteName: site.title,
    title: site.title,
    description: site.description,
    images: [
      {
        url: assetPath("/og.png"),
        width: 1200,
        height: 630,
        alt: `${site.name} — ${site.description}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
    images: [assetPath("/og.png")],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f6f3ec",
};

const NAV = [
  { href: "/#about", label: "自我介绍" },
  { href: "/#education", label: "教育" },
  { href: "/#experience", label: "实习" },
  { href: "/#work", label: "项目" },
  { href: "/#awards", label: "获奖" },
  { href: "/#contact", label: "联系" },
];

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const { emailUser, emailDomain } = site.contact;
  return (
    <html lang="zh-CN">
      <body>
        <header className="nav">
          <div className="navIn">
            <Link href="/" className="brand">
              <span className="brandLat">{site.nameLatin}</span>
            </Link>
            <nav className="navLinks">
              {NAV.map((n) => (
                <Link key={n.href} href={n.href}>
                  {n.label}
                </Link>
              ))}
            </nav>
            <CopyLink url={site.shareUrl} />
          </div>
        </header>

        <main>{children}</main>

        <footer className="foot" id="contact">
          <div className="footIn">
            <div>
              <div className="factK" style={{ marginTop: 0 }}>
                联系方式 · CONTACT
              </div>
              <a className="mail" href={`mailto:${emailUser}@${emailDomain}`}>
                <span>{emailUser}</span>
                <span className="at" aria-hidden="true" />
                <span>{emailDomain}</span>
              </a>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
