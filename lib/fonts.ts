import { Inter, JetBrains_Mono, Playfair_Display } from "next/font/google";

export const display = Playfair_Display({
  variable: "--font-display-src",
  subsets: ["latin", "cyrillic"],
  weight: ["500", "600", "700"],
});

export const body = Inter({
  variable: "--font-body-src",
  subsets: ["latin", "cyrillic"],
});

export const mono = JetBrains_Mono({
  variable: "--font-mono-src",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500"],
});

export const fontVars = `${display.variable} ${body.variable} ${mono.variable}`;
