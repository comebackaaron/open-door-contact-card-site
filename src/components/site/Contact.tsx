import { useEffect, useState } from "react";
import type { ChangeEvent, SyntheticEvent } from "react";
import { toast } from "sonner";
import { ArrowUpRight, Clock3, Mail, MapPin, Phone, Send } from "lucide-react";
import { Eyebrow, Reveal, onPrefill } from "./primitives";

const SERVICE_OPTIONS = ["Création de site web", "Refonte / modernisation", "Maintenance & suivi", "Assistance informatique", "Outils & automatisations", "Conseil numérique", "Autre demande"];
const EMPTY = { name:"", email:"", phone:"", service:"", message:"" };
const inputClass = "w-full rounded-xl border border-white/10 bg-[#0B1320] px-4 py-3.5 text-sm text-white placeholder:text-slate-600 outline-none transition focus:border-cyan-300/50 focus:bg-[#0D1929]";
const labelClass = "mb-2 block font-mono text-[9px] font-bold uppercase tracking-[.18em] text-slate-500";

export default function Contact(): React.ReactNode {
  const [form, setForm] = useState(EMPTY);
  const set = (key: keyof typeof EMPTY) => (event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>): void => setForm((current) => ({ ...current, [key]:event.target.value }));

  useEffect(() => onPrefill((service) => setForm((current) => ({ ...current, service }))), []);

  const submit = (event: SyntheticEvent<HTMLFormElement>): void => {
    event.preventDefault();
    const body = "Nom : " + form.name + "\nTéléphone : " + form.phone + "\nE-mail : " + form.email + "\nProjet : " + form.service + "\n\n" + form.message;
    window.location.href = "mailto:aaronhubert443@gmail.com?subject=" + encodeURIComponent("Demande de projet — " + form.name) + "&body=" + encodeURIComponent(body);
    toast.success("Votre messagerie s'ouvre avec votre demande préremplie.");
  };

  const details = [
    { icon:Phone, label:"Téléphone", value:"06 68 27 77 76", href:"tel:+33668277776" },
    { icon:Mail, label:"E-mail", value:"aaronhubert443@gmail.com", href:"mailto:aaronhubert443@gmail.com" },
    { icon:MapPin, label:"Localisation", value:"Le Havre · Normandie · France à distance" },
    { icon:Clock3, label:"Disponibilité", value:"Du lundi au samedi · 9h à 19h" },
  ];

  return (
    <section id="contact" data-testid="contact-section" className="relative overflow-hidden bg-[#070B13] py-24 text-white lg:py-32">
      <div className="absolute -right-40 top-0 h-[500px] w-[500px] rounded-full bg-blue-600/10 blur-[130px]" />
      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div><Eyebrow light>Contact & premier échange</Eyebrow><h2 className="mt-5 text-4xl font-black leading-[1.02] tracking-[-.055em] sm:text-5xl lg:text-6xl">Une idée à concrétiser ?<br /><span className="bg-gradient-to-r from-cyan-300 to-violet-300 bg-clip-text text-transparent">Parlons-en.</span></h2></div>
          <p className="max-w-md text-sm leading-[1.9] text-slate-400">Expliquez-moi votre projet en quelques lignes. Nous pourrons clarifier le besoin, les possibilités et les prochaines étapes.</p>
        </Reveal>

        <Reveal>
          <div className="relative overflow-hidden rounded-[30px] border border-white/10 bg-[#0E1725] shadow-[0_35px_100px_-50px_rgba(0,0,0,.95)]">
            <div className="trame-dark absolute inset-0 opacity-70" />
            <div className="relative grid gap-10 p-6 sm:p-9 lg:grid-cols-[.85fr_1.15fr] lg:gap-14 lg:p-12">
              <div>
                <div className="relative h-52 overflow-hidden rounded-[22px] border border-white/10 sm:h-64">
                  <img src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=88" alt="Infrastructure de serveurs informatiques illuminée" className="h-full w-full object-cover opacity-65" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1421] via-transparent to-transparent" />
                  <span className="absolute bottom-4 left-4 rounded-full border border-white/15 bg-black/35 px-3 py-2 font-mono text-[9px] font-bold uppercase tracking-widest text-cyan-200 backdrop-blur">Aaron Web & Services</span>
                </div>
                <h3 className="mt-8 text-2xl font-black text-white">Un contact direct.</h3>
                <p className="mt-3 max-w-md text-sm leading-[1.85] text-slate-400">Vous échangez directement avec la personne qui étudie et réalise votre demande. Pas de plateforme intermédiaire ni de discours compliqué.</p>
                <div className="mt-7 grid gap-3 sm:grid-cols-2">
                  {details.map((detail) => <div key={detail.label} className="min-w-0 rounded-2xl border border-white/10 bg-white/[.035] p-4">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-cyan-300/15 bg-cyan-300/10 text-cyan-200"><detail.icon className="h-4 w-4" /></span>
                    <p className="mt-4 font-mono text-[9px] font-bold uppercase tracking-[.16em] text-slate-500">{detail.label}</p>
                    {detail.href ? <a href={detail.href} className="mt-1 block break-all text-xs font-bold leading-relaxed text-white hover:text-cyan-200">{detail.value}</a> : <p className="mt-1 text-xs font-bold leading-relaxed text-white">{detail.value}</p>}
                  </div>)}
                </div>
              </div>

              <form data-testid="contact-form" onSubmit={submit} className="rounded-[24px] border border-white/10 bg-[#121E2E] p-6 sm:p-8">
                <div className="mb-7 flex items-center justify-between gap-4"><div><p className="text-xl font-black text-white">Décrivez votre besoin</p><p className="mt-1 text-xs text-slate-500">Les champs avec * sont obligatoires.</p></div><span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-300/10 text-cyan-200"><Send className="h-5 w-5" /></span></div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div><label htmlFor="c-name" className={labelClass}>Nom et prénom *</label><input id="c-name" data-testid="contact-form-name" required minLength={2} value={form.name} onChange={set("name")} placeholder="Votre nom" className={inputClass} autoComplete="name" /></div>
                  <div><label htmlFor="c-phone" className={labelClass}>Téléphone</label><input id="c-phone" data-testid="contact-form-phone" type="tel" value={form.phone} onChange={set("phone")} placeholder="06 12 34 56 78" className={inputClass} autoComplete="tel" /></div>
                  <div className="sm:col-span-2"><label htmlFor="c-email" className={labelClass}>Adresse e-mail *</label><input id="c-email" data-testid="contact-form-email" type="email" required value={form.email} onChange={set("email")} placeholder="vous@exemple.fr" className={inputClass} autoComplete="email" /></div>
                  <div className="sm:col-span-2"><label htmlFor="c-service" className={labelClass}>Type de projet</label><select id="c-service" data-testid="contact-form-service-select" value={form.service} onChange={set("service")} className={inputClass}><option value="" className="bg-[#121E2E]">Sélectionner un sujet…</option>{SERVICE_OPTIONS.map((service) => <option key={service} value={service} className="bg-[#121E2E]">{service}</option>)}</select></div>
                  <div className="sm:col-span-2"><label htmlFor="c-message" className={labelClass}>Votre message *</label><textarea id="c-message" data-testid="contact-form-message" required minLength={5} value={form.message} onChange={set("message")} placeholder="Expliquez votre idée, votre besoin ou le problème rencontré…" rows={6} className={inputClass + " resize-y"} /></div>
                </div>
                <button data-testid="contact-form-submit-button" type="submit" className="group mt-6 flex w-full items-center justify-between rounded-full bg-cyan-300 px-6 py-4 text-sm font-black text-[#06111B] transition hover:-translate-y-0.5 hover:bg-white"><span>Préparer mon message</span><ArrowUpRight className="h-5 w-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" /></button>
                <p className="mt-4 text-center text-[10px] leading-relaxed text-slate-500">Votre logiciel de messagerie s'ouvrira avec le message prérempli. Vous pourrez le relire avant l'envoi.</p>
              </form>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
