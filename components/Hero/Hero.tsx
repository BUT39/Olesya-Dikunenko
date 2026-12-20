import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import css from "./Hero.module.css";

export default async function Hero() {
  const t = await getTranslations("hero");

  return (
    <section className={css.hero}>
      <div className={css.content}>
        <p className={css.role}>{t("role")}</p>
        <h1 className={css.title}>
          {t("name")}
          <span className={css.titleDot}>.</span>
        </h1>
        <p className={css.slogan}>
          <span className={css.accent}>{t("line1")}</span>
          <br />
          {t("line2a")} <span className={css.accent}>{t("line2b")}</span>
        </p>
        <div className={css.line} />

        <div className={css.actions}>
          <Link href="/#works" className={css.primary}>
            {t("viewWork")}
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M12 4V20M18 14L12 20L6 14"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
          <Link href="/resume" className={css.secondary}>
            <span className={css.linkText}>{t("viewResume")}</span>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path
                d="M18 6L6 18M18 16V6H8"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                stroke="currentColor"
              />
            </svg>
          </Link>
        </div>
      </div>

      <div className={css.imageWrap}>
        <Image
          src="/images/hero-girl.png"
          alt={t("name")}
          width={698}
          height={799}
          priority
          className={css.image}
        />
      </div>
    </section>
  );
}
