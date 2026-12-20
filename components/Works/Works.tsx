import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import css from "./Works.module.css";
import Image from "next/image";

const projects = [
  {
    key: "kolo",
    stage: { width: 557, height: 489 },
    bg: { left: 0, top: 80, width: 519, height: 297, color: "#e1dcf8" },
    layers: [
      {
        src: "/images/kolo-top.png",
        width: 329,
        height: 207,
        left: 128,
        top: 22,
        tilt: 8,
        shift: -16,
      },
      {
        src: "/images/kolo-bottom.png",
        width: 403,
        height: 252,
        left: 70,
        top: 210,
        tilt: -8,
        shift: 21,
      },
    ],
    badge: { left: 449, top: 17 },
    href: "/",
  },
];
export default async function Works({
  children,
}: {
  children?: React.ReactNode;
}) {
  const t = await getTranslations("works");
  const [viewFirst, ...viewRest] = t("viewCase").split(" ");

  return (
    <section id="works" className={css.works}>
      <div className={css.top}>
        <p className={css.label}>{t("label")}</p>

        <Link href="/#works" className={css.viewAll}>
          <span className={css.linkText}>{t("viewAll")}</span>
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

      <h2 className={css.title}>
        {t("titleStart")} <span className={css.few}>{t("titleAccent")}</span>{" "}
        {t("titleEnd")}
        <span className={css.accent}>.</span>
      </h2>

      <ul className={css.list}>
        {projects.map((p, i) => (
          <li
            key={p.key}
            className={i % 2 ? `${css.item} ${css.reverse}` : css.item}
          >
            <span className={css.number}>
              {String(i + 1).padStart(2, "0")}
              <span className={css.numberDot}>.</span>
            </span>

            <div className={css.card}>
              <div
                className={css.stage}
                style={{ width: p.stage.width, height: p.stage.height }}
              >
                <div
                  className={css.art}
                  role="img"
                  aria-label={t(`${p.key}.title`)}
                >
                  <span
                    className={css.bg}
                    style={{
                      left: p.bg.left,
                      top: p.bg.top,
                      width: p.bg.width,
                      height: p.bg.height,
                      background: p.bg.color,
                    }}
                  />
                  {p.layers.map((l) => (
                    <Image
                      key={l.src}
                      src={l.src}
                      alt=""
                      width={l.width}
                      height={l.height}
                      className={css.layer}
                      style={
                        {
                          left: l.left,
                          top: l.top,
                          "--tilt": `${l.tilt}deg`,
                          "--shift": `${l.shift}px`,
                        } as React.CSSProperties
                      }
                    />
                  ))}
                </div>

                <Link
                  href={p.href}
                  className={css.badge}
                  style={{ left: p.badge.left, top: p.badge.top }}
                >
                  <span className={css.badgeText}>
                    <span className={css.badgeWord}>{viewFirst}</span>
                    <Image
                      src="/icons/arrow.svg"
                      alt=""
                      width={24}
                      height={24}
                      className={css.badgeArrow}
                    />
                    <span className={css.badgeWord}>{viewRest.join(" ")}</span>
                  </span>
                </Link>
              </div>

              <div className={css.info}>
                <h3 className={css.projectTitle}>{t(`${p.key}.title`)}</h3>
                <p className={css.tags}>{t(`${p.key}.type`)}</p>
                <p className={css.text}>{t(`${p.key}.text`)}</p>
                <ul className={`${css.tags} ${css.skills}`}>
                  {t(`${p.key}.skills`)
                    .split(" · ")
                    .map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                </ul>
              </div>
            </div>
          </li>
        ))}
        {children}
      </ul>
    </section>
  );
}
