import LanguageSwitcher from "@/components/LanguageSwitcher/LanguageSwitcher";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Hero from "@/components/Hero/Hero";
import Works from "@/components/Works/Works";
import Foxtrot from "@/components/Foxtrot/Foxtrot";
import OldLion from "@/components/OldLion/OldLion";
import Services from "@/components/Services/Services";
import Lillo from "@/components/Lillo/Lillo";
import About from "@/components/About/About";
import Contact from "@/components/Contact/Contact";

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("hero");

  return (
    <>
      <Hero />
      <Works>
        <Foxtrot />
        <OldLion />
        <Lillo />
      </Works>
      <Services />
      <About />
      <Contact />
    </>
  );
}
