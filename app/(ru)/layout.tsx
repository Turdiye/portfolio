import type { Metadata } from "next";
import { copy } from "@/lib/copy";
import { fontVars } from "@/lib/fonts";
import "../globals.css";

export const metadata: Metadata = {
  title: copy.ru.meta.title,
  description: copy.ru.meta.description,
  alternates: { canonical: "/", languages: { ru: "/", en: "/en" } },
};

export default function RuRootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru" className={`${fontVars} h-full antialiased`}>
      <body className="grain min-h-full bg-void">{children}</body>
    </html>
  );
}
