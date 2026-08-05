import { copy } from "@/lib/copy";
import type { Locale } from "@/lib/projects";
import About from "./About";
import Backdrop from "./Backdrop";
import Contact from "./Contact";
import Footer from "./Footer";
import Hero from "./Hero";
import Nav from "./Nav";
import Process from "./Process";
import Services from "./Services";
import Stats from "./Stats";
import Ticker from "./Ticker";
import Work from "./Work";

/** The whole page, rendered once per locale. */
export default function Landing({ locale }: { locale: Locale }) {
  const t = copy[locale];

  return (
    <>
      <Backdrop />
      <Nav t={t} locale={locale} />
      <main>
        <Hero t={t} locale={locale} />
        <Ticker t={t} />
        <Stats t={t} />
        <About t={t} />
        <Work t={t} locale={locale} />
        <Services t={t} />
        <Process t={t} />
        <Contact t={t} locale={locale} />
      </main>
      <Footer t={t} />
    </>
  );
}
