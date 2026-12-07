import type { Metadata, Viewport } from "next";
import { fontVariables } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Piyush Upadhyay — Video editor & AI video",
    template: "%s — Piyush Upadhyay",
  },
  description: "Cut to the feeling. Video editor & AI video, working worldwide.",
};

export const viewport: Viewport = {
  themeColor: "#0C0B0A",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={fontVariables}>
      <body className="min-h-dvh bg-ink text-paper">{children}</body>
    </html>
  );
}
