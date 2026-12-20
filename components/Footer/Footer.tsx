import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import css from "./Footer.module.css";

const exploreLinks = [
  { key: "works", href: "/#works" },
  { key: "services", href: "/#services" },
  { key: "about", href: "/about" },
  { key: "resume", href: "/resume" },
  { key: "contact", href: "/#contact" },
];

const socialLinks = [
  { label: "olesya.dk.pro@gmail.com", href: "mailto:olesya.dk.pro@gmail.com" },
  { label: "LinkedIn", href: "https://linkedin.com..." },
  { label: "Telegram", href: "https://t.me..." },
  { label: "Behance", href: "https://behance.net..." },
];

export default async function Footer() {
  const t = await getTranslations("footer");

  return (
    <footer className={css.footer}>
      <div className={css.brand}>
        <p className={css.logo}>
          Olesya Dk<span>.</span>
        </p>
        <p className={css.role}>{t("role")}</p>
      </div>
      <div className={css.column}>
        <h3 className={css.title}>{t("exploreTitle")}</h3>
        <ul className={css.list}>
          {exploreLinks.map(({ key, href }) => (
            <li key={key}>
              <Link href={href} className={css.link}>
                {t(key)}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div className={css.column}>
        <h3 className={css.title}>{t("elsewhereTitle")}</h3>
        <ul className={css.list}>
          {socialLinks.map(({ label, href }) => (
            <li key={label}>
              <a
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={
                  href.startsWith("http") ? "noopener noreferrer" : undefined
                }
                className={css.socialLink}
              >
                {href.startsWith("mailto:") ? (
                  <>
                    <span className={css.desktopEmail}>{label}</span>
                    <span className={css.mobileEmail}>EMAIL</span>
                  </>
                ) : (
                  label
                )}
                <svg width="33" height="33" viewBox="0 0 33 33" fill="none">
                  <path
                    d="M24.75 8.25L8.25 24.75M24.75 22V8.25H11"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    stroke="currentColor"
                  />
                </svg>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className={css.actions}>
        <a href="#" className={css.backToTop}>
          {t("backToTop")}
          <svg width="27" height="27" viewBox="0 0 27 27" fill="none">
            <path
              d="M13.5 22.5V4.5M20.25 11.25L13.5 4.5L6.75 11.25"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              stroke="currentColor"
            />
          </svg>
        </a>
        <p className={css.copyright}>{t("copyright")}</p>
      </div>
    </footer>
  );
}
