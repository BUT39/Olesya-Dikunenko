import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import shared from "../Works/Works.module.css";
import foxtrot from "../Foxtrot/Foxtrot.module.css";
import css from "./OldLion.module.css";

export default async function OldLion() {
  const t = await getTranslations("works");
  const [viewFirst, ...viewRest] = t("viewCase").split(" ");

  return (
    <li className={shared.item}>
      <span className={shared.number}>
        03<span className={shared.numberDot}>.</span>
      </span>

      <div className={css.card}>
        <div
          className={`${shared.stage} ${css.stage}`}
          style={{ width: 574, height: 540 }}
        >
          <div
            className={shared.art}
            role="img"
            aria-label={t("oldLion.title")}
          >
            <span
              className={shared.bg}
              style={{
                left: 0,
                top: 54,
                width: 540,
                height: 309,
                borderRadius: 24,
                background: "#e3dbce",
              }}
            />
            <Image
              src="/images/old-lion-top.png"
              alt=""
              width={331}
              height={221}
              className={`${css.layer} ${css.layerTop}`}
            />
            <Image
              src="/images/old-lion-bottom.png"
              alt=""
              width={377}
              height={282}
              className={`${css.layer} ${css.layerBottom}`}
            />
          </div>

          <Link
            href="/"
            className={`${shared.badge} ${css.badge}`}
            style={{ left: 467, top: 8 }}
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
          <h3 className={foxtrot.title}>{t("oldLion.title")}</h3>
          <p className={foxtrot.type}>{t("oldLion.type")}</p>
          <p className={foxtrot.text}>{t("oldLion.text")}</p>
          <ul className={foxtrot.skills}>
            {t("oldLion.skills")
              .split(" · ")
              .map((s) => (
                <li key={s}>{s}</li>
              ))}
          </ul>

          <Link href="/" className={foxtrot.feedback}>
            <span className={foxtrot.play}>
              <Image src="/icons/play.svg" alt="" width={40} height={40} />
            </span>
            <span className={foxtrot.feedbackText}>
              <span className={foxtrot.feedbackTitle}>
                {t("oldLion.feedbackTitle")}
              </span>
              <span className={foxtrot.feedbackSub}>
                {t("oldLion.feedbackSub")}
              </span>
            </span>
          </Link>
        </div>
      </div>
    </li>
  );
}
