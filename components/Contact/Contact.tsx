import Image from "next/image";
import { getTranslations } from "next-intl/server";
import ContactForm from "./ContactForm";
import css from "./Contact.module.css";

const links = [
  { label: "olesya.dk.pro@gmail.com", href: "mailto:olesya.dk.pro@gmail.com" },
  { label: "LinkedIn", href: "#" },
  { label: "Telegram", href: "#" },
  { label: "Behance", href: "#" },
];

export default async function Contact() {
  const t = await getTranslations("contact");

  return (
    <section id="contact" className={css.contact}>
      <div className={css.info}>
        <p className={css.label}>{t("label")}</p>

        <h2 className={css.title}>
          {t("titleStart")}{" "}
          <span className={css.accent}>{t("titleAccent")}</span> {t("titleEnd")}
          <span className={css.dot}>.</span>
        </h2>

        <p className={css.text}>{t("text")}</p>

        <p className={css.find}>{t("find")}</p>
        <ul className={css.links}>
          {links.map(({ label, href }) => (
            <li key={label}>
              <a href={href} target="_blank" rel="noopener noreferrer">
                {label}
                <Image
                  src="/icons/arrow-dark.svg"
                  alt=""
                  width={33}
                  height={33}
                />
              </a>
            </li>
          ))}
        </ul>
      </div>

      <ContactForm
        labels={{
          name: t("form.name"),
          email: t("form.email"),
          type: t("form.type"),
          message: t("form.message"),
          send: t("form.send"),
        }}
        types={t.raw("types") as string[]}
      />
    </section>
  );
}
