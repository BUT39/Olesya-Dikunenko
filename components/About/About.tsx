import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import shared from "../Works/Works.module.css";
import css from "./About.module.css";

export default async function About() {
  const t = await getTranslations("about");

  return (
    <section id="about" className={css.about}>
      <Image
        alt=""
        src="/images/about-arc.svg"
        width={520}
        height={260}
        className={css.arc}
      />
      <Image
        src="/images/about-ring.svg"
        alt=""
        width={228}
        height={186}
        className={css.ring}
      />
      <div className={css.inner}>
        <p className={css.label}>{t("label")}</p>

        <div className={css.grid}>
          <h2 className={css.title}>
            {t("titleStart")}
            <span className={css.accent}>
              {t("titleAccent")}
              <span className={css.dot}>.</span>
            </span>
          </h2>

          <div className={css.text}>
            <p>{t("p1")}</p>
            <p>{t("p2")}</p>
            <Link href="/about" className={css.more}>
              <span className={css.moreText}>{t("link")}</span>

              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path
                  d="M18 6L6 18M18 16V6H8"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  stroke="#1F1A17"
                />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
