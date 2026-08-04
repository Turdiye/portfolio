import type { Metadata } from "next";
import { copy } from "@/lib/copy";
import { fontVars } from "@/lib/fonts";
import "../globals.css";

export const metadata: Metadata = {
  title: copy.en.meta.title,
  description: copy.en.meta.description,
  alternates: { canonical: "/en", languages: { ru: "/", en: "/en" } },
};

export default function EnRootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${fontVars} h-full antialiased`}>
      <body className="grain min-h-full bg-void">{children}</body>
    </html>
  );
}
