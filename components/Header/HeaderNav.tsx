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

  const handleAnchorClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    close();

    if (href.startsWith("/#")) {
      const targetId = href.slice(2);
      const element = document.getElementById(targetId);

      if (element) {
        e.preventDefault();
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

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
              <a
                href={href}
                className={css.link}
                onClick={(e) => handleAnchorClick(e, href)}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        <Link
          href="/#contact"
          className={css.cta}
          onClick={(e) => handleAnchorClick(e, "/#contact")}
        >
          {ctaLabel}
        </Link>

        <LanguageSwitcher />
      </nav>
    </>
  );
}
