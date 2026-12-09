import { useEffect, useState } from "react";
import type { ChangeEvent, SyntheticEvent } from "react";
import { toast } from "sonner";
import { ArrowRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { Eyebrow, Reveal, onPrefill } from "./primitives";

const SERVICE_OPTIONS = [
  "Création de site web",
  "Refonte / modernisation",
  "Maintenance & suivi",
  "Assistance à distance",
  "Solutions digitales",
  "Conseil & accompagnement",
  "Autre demande",
];
const EMPTY = { name: "", email: "", phone: "", service: "", message: "" };

const inputCls =
  "w-full rounded-xl border border-white/10 bg-ink-2 px-4 py-3.5 text-[15px] text-white placeholder:text-white/30 outline-none transition-colors focus:border-royal-pale/60";
const labelCls = "mb-2 block font-mono text-[10.5px] font-semibold uppercase tracking-[0.2em] text-white/50";

export default function Contact(): React.ReactNode {
  const [form, setForm] = useState(EMPTY);
  const set = (k: keyof typeof EMPTY) => (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>): void => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
  };

  useEffect(() => {
    return onPrefill((service) => {
      setForm((f) => ({ ...f, service }));
    });
  }, []);

  const submit = (e: SyntheticEvent<HTMLFormElement>): void => {
    e.preventDefault();
    const body = `Nom : ${form.name}\nTéléphone : ${form.phone}\nE-mail : ${form.email}\nPrestation : ${form.service}\n\n${form.message}`;
    window.location.href = `mailto:aaronhubert443@gmail.com?subject=${encodeURIComponent(`Demande de projet — ${form.name}`)}&body=${encodeURIComponent(body)}`;
    toast.success("Votre messagerie s'ouvre avec votre demande prête à envoyer.");
  };

  const details = [
    { icon: Phone, label: "Téléphone", testid: "contact-direct-phone-link", value: "06 68 27 77 76", href: "tel:+33668277776" },
    { icon: Mail, label: "E-mail", testid: "contact-direct-email-link", value: "aaronhubert443@gmail.com", href: "mailto:aaronhubert443@gmail.com" },
    { icon: MapPin, label: "Localisation", testid: "contact-location-indicator", value: "Le Havre, Normandie — France entière à distance" },
    { icon: Clock, label: "Disponibilité", testid: "contact-availability-indicator", value: "Du lundi au samedi — 9h00 à 19h00" },
  ];

  return (
    <section id="contact" data-testid="contact-section" className="bg-white pb-24 pt-8 lg:pb-32">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] bg-ink text-white shadow-[0_50px_110px_-50px_rgba(14,17,22,0.8)]">
            <div className="trame-dark absolute inset-0" aria-hidden="true" />
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_45%_at_80%_10%,rgba(37,99,235,0.3),transparent_70%)]" aria-hidden="true" />

            <div className="relative grid gap-14 p-7 sm:p-12 lg:grid-cols-[1fr_0.9fr] lg:p-16">
              <div>
                <Eyebrow light>Parlons de votre projet</Eyebrow>
                <h2 className="mt-5 font-sans text-3xl font-black tracking-[-0.03em] sm:text-4xl lg:text-[3rem] lg:leading-[1.06]">
                  Un projet en tête ?<br />Discutons-en.
                </h2>
                <p className="mt-5 max-w-md text-[16px] leading-relaxed text-white/60">
                  Expliquez-moi votre besoin en quelques lignes. Je vous réponds avec un avis clair et un
                  premier chiffrage, sans engagement.
                </p>

                <div className="mt-10 grid gap-4 sm:grid-cols-2">
                  {details.map((d) => (
                    <div key={d.label} className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-ink-2/70 p-4">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-royal/20 text-royal-pale">
                        <d.icon className="h-[18px] w-[18px]" strokeWidth={2} />
                      </span>
                      <div className="min-w-0">
                        <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-white/40">{d.label}</p>
                        {d.href === undefined ? (
                          <p data-testid={d.testid} className="mt-1 break-words text-[14.5px] font-semibold text-white">
                            {d.value}
                          </p>
                        ) : (
                          <a
                            href={d.href}
                            data-testid={d.testid}
                            className="mt-1 block break-words text-[14.5px] font-semibold text-white transition-colors hover:text-royal-pale"
                          >
                            {d.value}
                          </a>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <form data-testid="contact-form" onSubmit={submit} className="rounded-3xl border border-white/10 bg-ink-2/60 p-6 backdrop-blur sm:p-8">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="c-name" className={labelCls}>Votre nom *</label>
                    <input id="c-name" data-testid="contact-form-name" required minLength={2} value={form.name} onChange={set("name")} placeholder="Nom et prénom" className={inputCls} autoComplete="name" />
                  </div>
                  <div>
                    <label htmlFor="c-phone" className={labelCls}>Téléphone</label>
                    <input id="c-phone" data-testid="contact-form-phone" type="tel" value={form.phone} onChange={set("phone")} placeholder="06 12 34 56 78" className={inputCls} autoComplete="tel" />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="c-email" className={labelCls}>Votre e-mail *</label>
                    <input id="c-email" data-testid="contact-form-email" type="email" required value={form.email} onChange={set("email")} placeholder="vous@exemple.fr" className={inputCls} autoComplete="email" />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="c-service" className={labelCls}>Prestation souhaitée</label>
                    <select id="c-service" data-testid="contact-form-service-select" value={form.service} onChange={set("service")} className={`${inputCls} appearance-none`}>
                      <option value="">Choisir une prestation…</option>
                      {SERVICE_OPTIONS.map((s) => (
                        <option key={s} value={s} className="bg-ink-2">{s}</option>
                      ))}
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="c-message" className={labelCls}>Votre besoin *</label>
                    <textarea id="c-message" data-testid="contact-form-message" required minLength={5} value={form.message} onChange={set("message")} placeholder="Je souhaite créer un site web pour…" rows={5} className={`${inputCls} resize-y`} />
                  </div>
                </div>
                <button
                  data-testid="contact-form-submit-button"
                  type="submit"
                  className="group mt-6 inline-flex w-full items-center justify-center gap-3 rounded-full bg-royal px-7 py-4 text-[15px] font-bold text-white transition-all hover:bg-royal-deep disabled:cursor-not-allowed disabled:opacity-60"
                >
                  Préparer mon e-mail
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
                <p className="mt-4 text-center text-[12px] text-white/40">
                  Votre messagerie s'ouvrira avec le message prérempli. Vous pourrez le relire avant l'envoi.
                </p>
              </form>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
