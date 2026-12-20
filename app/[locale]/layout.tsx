import type { Metadata } from "next";
import { Manrope, Manuale, Cormorant_Garamond } from "next/font/google";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import "../globals.css";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";

const cormorant = Cormorant_Garamond({
  subsets: ["latin", "cyrillic"],
  weight: "700",
  variable: "--font-cormorant",
});

const manrope = Manrope({
  subsets: ["latin", "cyrillic"],
  variable: "--font-main",
});

const manuale = Manuale({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-manuale",
});
export const metadata: Metadata = {
  title: "Olesya Dk. — UX/UI Designer",
  description: "Portfolio of Olesya Dikunenko, UX/UI designer",
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  return (
    <html lang={locale === "ua" ? "uk" : "en"}>
      <body
        className={`${manrope.variable} ${manuale.variable} ${cormorant.variable}`}
      >
        <NextIntlClientProvider>
          <Header />
          {children}
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
