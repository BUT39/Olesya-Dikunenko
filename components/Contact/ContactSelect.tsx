"use client";

import { useEffect, useId, useRef, useState } from "react";
import css from "./Contact.module.css";

type Props = {
  name: string;
  label: string;
  options: string[];
  value: string;
  onChange: (value: string) => void;
  error?: boolean;
};

export default function ContactSelect({
  name,
  label,
  options,
  value,
  onChange,
  error,
}: Props) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const listId = useId();

  useEffect(() => {
    if (!open) return;

    const onDown = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const classes = [css.select, open && css.selectOpen, error && css.selectError]
    .filter(Boolean)
    .join(" ");

  return (
    <div ref={rootRef}>
      {value && <span className={css.selectLabel}>{label}</span>}

      <div className={classes}>
        <input type="hidden" name={name} value={value} />

        <button
          type="button"
          className={css.selectButton}
          aria-expanded={open}
          aria-controls={listId}
          onClick={() => setOpen((o) => !o)}
        >
          <span className={value ? css.selectValue : css.selectPlaceholder}>
            {value || label}
          </span>
          <svg
            className={css.chevron}
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M5 7.5l5 5 5-5"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        {open && (
          <ul id={listId} className={css.selectList}>
            {options.map((option) => (
              <li key={option}>
                <button
                  type="button"
                  className={
                    option === value
                      ? `${css.option} ${css.optionActive}`
                      : css.option
                  }
                  onClick={() => {
                    onChange(option);
                    setOpen(false);
                  }}
                >
                  {option}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
