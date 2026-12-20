import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import shared from "../Works/Works.module.css";
import foxtrot from "../Foxtrot/Foxtrot.module.css";
import css from "./Lillo.module.css";

export default async function Lillo() {
  const t = await getTranslations("works");
  const [viewFirst, ...viewRest] = t("viewCase").split(" ");

  return (
    <li className={`${shared.item} ${shared.reverse} ${css.last}`}>
      <span className={`${shared.number} ${css.number}`}>
        04<span className={shared.numberDot}>.</span>
      </span>

      <div className={css.card}>
        <div
          className={`${shared.stage} ${css.stage}`}
          style={{ width: 589, height: 561 }}
        >
          <div className={shared.art} role="img" aria-label={t("lillo.title")}>
            <span
              className={shared.bg}
              style={{
                left: 48,
                top: 60,
                width: 540,
                height: 309,
                borderRadius: 24,
                background: "#d5d6bf",
              }}
            />
            <Image
              src="/images/lillo-top.png"
              alt=""
              width={363}
              height={242}
              className={`${css.layer} ${css.layerTop}`}
            />
            <Image
              src="/images/lillo-bottom.png"
              alt=""
              width={410}
              height={291}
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
          <h3 className={foxtrot.title}>{t("lillo.title")}</h3>
          <p className={foxtrot.type}>{t("lillo.type")}</p>
          <p className={foxtrot.text}>{t("lillo.text")}</p>
          <ul className={foxtrot.skills}>
            {t("lillo.skills")
              .split(" · ")
              .map((s) => (
                <li key={s}>{s}</li>
              ))}
          </ul>
        </div>
      </div>
    </li>
  );
}
