import { useEffect, useMemo, useState, type FormEvent } from "react";
import { useSearchParams } from "react-router";
import { BrandSelect } from "./BrandSelect";
import { useContent } from "../i18n/useContent";
import { useLocale } from "../i18n/LocaleProvider";
import { getUi } from "../i18n/ui";

export function ContactForm() {
  const { locale } = useLocale();
  const ui = getUi(locale);
  const { contacto } = useContent();
  const [params] = useSearchParams();
  const initialMotive = useMemo(() => {
    const raw = params.get("motivo") ?? "";
    return contacto.motives.some((m) => m.value === raw) ? raw : "participar";
  }, [params, contacto.motives]);

  const [motive, setMotive] = useState(initialMotive);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    setMotive(initialMotive);
  }, [initialMotive]);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const selected = contacto.motives.find((m) => m.value === motive)?.label ?? ui.nav.contact;
    const subject = encodeURIComponent(`STEM Racing Spain · ${selected}`);
    const body = encodeURIComponent(
      `${ui.contactForm.bodyName}: ${name}\n${ui.contactForm.bodyEmail}: ${email}\n${ui.contactForm.bodyMotive}: ${selected}\n\n${message}`,
    );
    window.location.href = `mailto:${contacto.email}?subject=${subject}&body=${body}`;
  }

  const field =
    "w-full border border-line bg-carbon-950 px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-white/35 focus:border-brand-gold";

  return (
    <form className="grid gap-5" onSubmit={onSubmit}>
      <BrandSelect
        label={ui.contactForm.motive}
        value={motive}
        onChange={setMotive}
        options={[...contacto.motives]}
        className="w-full"
      />
      <label className="grid gap-2">
        <span className="font-display text-sm tracking-[0.18em] text-brand-gold">
          {ui.contactForm.name}
        </span>
        <input
          className={field}
          name="name"
          required
          autoComplete="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder={ui.contactForm.namePh}
        />
      </label>
      <label className="grid gap-2">
        <span className="font-display text-sm tracking-[0.18em] text-brand-gold">
          {ui.contactForm.email}
        </span>
        <input
          className={field}
          type="email"
          name="email"
          required
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="tu@email.com"
        />
      </label>
      <label className="grid gap-2">
        <span className="font-display text-sm tracking-[0.18em] text-brand-gold">
          {ui.contactForm.message}
        </span>
        <textarea
          className={`${field} min-h-[8.5rem] resize-y`}
          name="message"
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={ui.contactForm.messagePh}
        />
      </label>
      <p className="text-sm text-white/60">
        {ui.contactForm.responseHint}{" "}
        <span className="text-brand-gold">{contacto.responseTime}</span>.
      </p>
      <button type="submit" className="btn-brand inline-flex w-fit px-6 py-3 text-sm font-bold tracking-[0.1em]">
        {ui.contactForm.submit}
      </button>
    </form>
  );
}
