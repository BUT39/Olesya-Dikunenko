import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import shared from "../Works/Works.module.css";
import css from "./Foxtrot.module.css";

export default async function Foxtrot() {
  const t = await getTranslations("works");
  const [viewFirst, ...viewRest] = t("viewCase").split(" ");

  return (
    <li className={`${shared.item} ${shared.reverse}`}>
      <span className={shared.number}>
        02<span className={shared.numberDot}>.</span>
      </span>

      <div className={css.card}>
        <div
          className={`${shared.stage} ${css.stage}`}
          style={{ width: 601, height: 464 }}
        >
          <div
            className={shared.art}
            role="img"
            aria-label={t("foxtrot.title")}
          >
            <span
              className={shared.bg}
              style={{
                left: 61,
                top: 58,
                width: 540,
                height: 309,
                background: "#c6e2f2",
              }}
            />
            <Image
              src="/images/foxtrot-top.png"
              alt=""
              width={361}
              height={203}
              className={`${css.layer} ${css.layerTop}`}
            />
            <Image
              src="/images/foxtrot-bottom.png"
              alt=""
              width={410}
              height={237}
              className={`${css.layer} ${css.layerBottom}`}
            />
          </div>

          <Link
            href="/"
            className={`${shared.badge} ${css.badge}`}
            style={{ left: 8, top: 8 }}
          >
            <span className={shared.badgeText}>
              <span className={shared.badgeWord}>{viewFirst}</span>
              <Image
                src="/icons/arrow.svg"
                alt=""
                width={24}
                height={24}
                className={shared.badgeArrow}
              />
              <span className={shared.badgeWord}>{viewRest.join(" ")}</span>
            </span>
          </Link>
        </div>

        <div className={css.info}>
          <h3 className={css.title}>{t("foxtrot.title")}</h3>
          <p className={css.type}>{t("foxtrot.type")}</p>
          <p className={css.text}>{t("foxtrot.text")}</p>
          <ul className={css.skills}>
            {t("foxtrot.skills")
              .split(" · ")
              .map((s) => (
                <li key={s}>{s}</li>
              ))}
          </ul>

          <Link href="/" className={css.feedback}>
            <span className={css.play}>
              <Image src="/icons/play.svg" alt="" width={40} height={40} />
            </span>
            <span className={css.feedbackText}>
              <span className={css.feedbackTitle}>
                {t("foxtrot.feedbackTitle")}
              </span>
              <span className={css.feedbackSub}>
                {t("foxtrot.feedbackSub")}
              </span>
            </span>
          </Link>
        </div>
      </div>
    </li>
  );
}
