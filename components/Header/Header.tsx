import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import HeaderNav from "./HeaderNav";
import css from "./Header.module.css";

const links = [
  { key: "works", href: "/#works" },
  { key: "services", href: "/#services" },
  { key: "about", href: "/about" },
  { key: "resume", href: "/resume" },
  { key: "contact", href: "/#contact" },
];

export default async function Header() {
  const t = await getTranslations("nav");

  return (
    <header className={css.header}>
      <Link href="/" className={css.logo}>
        Olesya Dk<span className={css.dot}>.</span>
      </Link>

      <HeaderNav
        links={links.map(({ key, href }) => ({ href, label: t(key) }))}
        ctaLabel={`${t("letsTalk")} ↓`}
      />
    </header>
  );
}
