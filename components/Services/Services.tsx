import Image from "next/image";
import { getTranslations } from "next-intl/server";
import css from "./Services.module.css";

const items = [
  { key: "web", width: 360, height: 199, effect: "wipe" },
  { key: "redesign", width: 336, height: 188, effect: "fade" },
  { key: "app", width: 326, height: 182, effect: "ripple" },
];

export default async function Services() {
  const t = await getTranslations("services");

  return (
    <section id="services" className={css.services}>
      <p className={css.label}>{t("label")}</p>

      <h2 className={css.title}>
        {t("titleStart")} <span className={css.accent}>{t("titleAccent")}</span>{" "}
        {t("titleEnd")}
        <span className={css.dot}>.</span>
      </h2>

      <ul className={css.list}>
        {items.map((item, i) => (
          <li key={item.key} className={css.item}>
            <span className={css.number}>
              {String(i + 1).padStart(2, "0")}
              <span className={css.numberDot}>.</span>
            </span>

            <div className={css.info}>
              <h3 className={css.itemTitle}>{t(`${item.key}.title`)}</h3>
              <ul className={css.itemText}>
                {t(`${item.key}.text`)
                  .split(" · ")
                  .map((s) => (
                    <li key={s}>{s}</li>
                  ))}
              </ul>
            </div>

            <div className={`${css.art} ${css[item.effect]}`}>
              <Image
                src={`/images/services/${item.key}.svg`}
                alt=""
                width={item.width}
                height={item.height}
                className={css.image}
              />
              <Image
                src={`/images/services/${item.key}-hover.svg`}
                alt=""
                width={item.width}
                height={item.height}
                className={`${css.image} ${css.imageHover}`}
              />
            </div>
          </li>
        ))}
      </ul>

      <div className={css.collab}>
        <p className={css.collabTitle}>{t("collabTitle")}</p>
        <ul className={css.collabTags}>
          {t("collabTags")
            .split(" · ")
            .map((s) => (
              <li key={s}>{s}</li>
            ))}
        </ul>
      </div>
    </section>
  );
}
