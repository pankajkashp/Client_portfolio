import type { Metadata, Viewport } from "next";
import { ClickSound } from "@/components/shell/ClickSound";
import { Cursor } from "@/components/shell/Cursor";
import { ScreenFx } from "@/components/shell/ScreenFx";
import { SkipLink } from "@/components/shell/SkipLink";
import { SmoothScroll } from "@/components/shell/SmoothScroll";
import { introScript } from "@/components/preloader/intro-script";
import { fontVariables } from "@/lib/fonts";
import { description, siteUrl } from "@/lib/seo";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Piyush Upadhyay — Video editor & AI video",
    template: "%s — Piyush Upadhyay",
  },
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Piyush Upadhyay",
    title: "Piyush Upadhyay — Turning potential into brands.",
    description,
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Piyush Upadhyay — Turning potential into brands." }],
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Piyush Upadhyay — Turning potential into brands.",
    description,
    images: ["/og.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#0C0B0A",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={fontVariables} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
      </head>
      <body className="min-h-dvh bg-ink text-paper">
        <SkipLink />
        {children}
        <ScreenFx />
        <Cursor />
        <ClickSound />
        <SmoothScroll />
      </body>
    </html>
  );
}
