"use client";

import Image from "next/image";
import { useState } from "react";
import ContactSelect from "./ContactSelect";
import css from "./Contact.module.css";

type Props = {
  labels: {
    name: string;
    email: string;
    type: string;
    message: string;
    send: string;
  };
  types: string[];
};

export default function ContactForm({ labels, types }: Props) {
  const [type, setType] = useState("");
  const [typeError, setTypeError] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!type) {
      setTypeError(true);
      return;
    }
    // тут пізніше буде відправка (поки це заглушка)
  }

  return (
    <form className={css.form} onSubmit={onSubmit}>
      <div className={css.row}>
        <label className={css.srOnly} htmlFor="name">
          {labels.name}
        </label>
        <input
          id="name"
          name="name"
          placeholder={labels.name}
          required
          className={css.field}
        />

        <label className={css.srOnly} htmlFor="email">
          {labels.email}
        </label>
        <input
          id="email"
          name="email"
          type="email"
          placeholder={labels.email}
          required
          className={css.field}
        />
      </div>

      <ContactSelect
        name="type"
        label={labels.type}
        options={types}
        value={type}
        error={typeError}
        onChange={(v) => {
          setType(v);
          setTypeError(false);
        }}
      />

      <label className={css.srOnly} htmlFor="message">
        {labels.message}
      </label>
      <textarea
        id="message"
        name="message"
        placeholder={labels.message}
        required
        className={`${css.field} ${css.textarea}`}
      />

      <button type="submit" className={css.send}>
        {labels.send}
        <Image src="/icons/arrow.svg" alt="" width={24} height={24} />
      </button>
    </form>
  );
}
