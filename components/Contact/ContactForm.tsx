"use client";

import Image from "next/image";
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
  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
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

      <label className={css.srOnly} htmlFor="type">
        {labels.type}
      </label>
      <select
        id="type"
        name="type"
        defaultValue=""
        required
        className={css.field}
      >
        <option value="" disabled>
          {labels.type}
        </option>
        {types.map((type) => (
          <option key={type} value={type}>
            {type}
          </option>
        ))}
      </select>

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
        <Image src="/icons/arrow.svg" alt="" width={16} height={16} />
      </button>
    </form>
  );
}
