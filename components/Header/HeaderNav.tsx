"use client";

import { useState } from "react";
import { Link } from "@/i18n/navigation";
import LanguageSwitcher from "../LanguageSwitcher/LanguageSwitcher";
import css from "./Header.module.css";

type Props = {
  links: { href: string; label: string }[];
  ctaLabel: string;
};

export default function HeaderNav({ links, ctaLabel }: Props) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <>
      <button
        type="button"
        className={css.burger}
        aria-label="Menu"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        <span />
        <span />
        <span />
      </button>

      <nav className={open ? `${css.nav} ${css.navOpen}` : css.nav}>
        <ul className={css.list}>
          {links.map(({ href, label }) => (
            <li key={href}>
              <Link href={href} className={css.link} onClick={close}>
                {label}
              </Link>
            </li>
          ))}
        </ul>

        <Link href="/#contact" className={css.cta} onClick={close}>
          {ctaLabel}
        </Link>

        <LanguageSwitcher />
      </nav>
    </>
  );
}
