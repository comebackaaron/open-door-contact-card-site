import { useEffect, useState } from "react";
import type { ChangeEvent, SyntheticEvent } from "react";
import { toast } from "sonner";
import { ArrowUpRight, Clock3, Mail, MapPin, Phone, Send } from "lucide-react";
import { Eyebrow, Reveal, onPrefill } from "./primitives";

const SERVICE_OPTIONS = ["Création de site web","Refonte / modernisation","Maintenance & suivi","Assistance à distance","Solutions digitales","Conseil & accompagnement","Autre demande"];
const EMPTY = { name:"", email:"", phone:"", service:"", message:"" };
const inputCls = "w-full rounded-xl border border-white/15 bg-white/[.07] px-4 py-3.5 text-[14px] text-white placeholder:text-white/30 outline-none transition-all focus:border-[#9BB9FF] focus:bg-white/[.1]";
const labelCls = "mb-2 block text-[10px] font-bold uppercase tracking-[.18em] text-white/50";

export default function Contact(): React.ReactNode {
  const [form,setForm] = useState(EMPTY);
  const set = (k:keyof typeof EMPTY)=>(e:ChangeEvent<HTMLInputElement|HTMLSelectElement|HTMLTextAreaElement>):void=>setForm(f=>({...f,[k]:e.target.value}));
  useEffect(()=>onPrefill(service=>setForm(f=>({...f,service}))),[]);
  const submit=(e:SyntheticEvent<HTMLFormElement>):void=>{
    e.preventDefault();
    const body=`Nom : ${form.name}\nTéléphone : ${form.phone}\nE-mail : ${form.email}\nPrestation : ${form.service}\n\n${form.message}`;
    window.location.href=`mailto:aaronhubert443@gmail.com?subject=${encodeURIComponent(`Demande de projet — ${form.name}`)}&body=${encodeURIComponent(body)}`;
    toast.success("Votre messagerie s'ouvre avec votre demande prête à envoyer.");
  };
  const details=[
    {icon:Phone,label:"Téléphone",value:"06 68 27 77 76",href:"tel:+33668277776"},
    {icon:Mail,label:"E-mail",value:"aaronhubert443@gmail.com",href:"mailto:aaronhubert443@gmail.com"},
    {icon:MapPin,label:"Basé au Havre",value:"Normandie · France entière à distance"},
    {icon:Clock3,label:"Disponibilité",value:"Du lundi au samedi · 9h à 19h"},
  ];
  return <section id="contact" data-testid="contact-section" className="relative overflow-hidden bg-white py-24 lg:py-32">
    <div className="mx-auto max-w-7xl px-5 lg:px-8">
      <Reveal><div className="relative overflow-hidden rounded-[32px] bg-[#10141D] text-white shadow-[0_45px_100px_-50px_rgba(15,23,42,.65)]">
        <div className="trame-dark absolute inset-0 opacity-60"/><div className="absolute -right-20 -top-24 h-[460px] w-[460px] rounded-full bg-royal/25 blur-[100px]"/>
        <div className="relative grid gap-12 p-7 sm:p-10 lg:grid-cols-[.9fr_1.1fr] lg:gap-16 lg:p-14">
          <div><Eyebrow light>Contact & premier échange</Eyebrow><h2 className="mt-6 text-4xl font-black leading-[1.02] tracking-[-.05em] sm:text-5xl">Votre projet<br/>commence <span className="text-[#9BB9FF]">ici.</span></h2><p className="mt-6 max-w-md text-base leading-[1.8] text-white/60">Décrivez-moi ce que vous souhaitez créer ou améliorer. Je vous répondrai pour faire le point et définir la suite, simplement.</p>
            <div className="mt-10 grid gap-3 sm:grid-cols-2">{details.map(d=><div key={d.label} className="rounded-2xl border border-white/10 bg-white/[.055] p-4"><span className="flex h-9 w-9 items-center justify-center rounded-xl bg-royal/25 text-[#9BB9FF]"><d.icon className="h-4 w-4"/></span><p className="mt-4 text-[9px] font-bold uppercase tracking-[.18em] text-white/40">{d.label}</p>{d.href?<a href={d.href} className="mt-1 block break-words text-[13px] font-semibold text-white hover:text-[#9BB9FF]">{d.value}</a>:<p className="mt-1 text-[13px] font-semibold text-white">{d.value}</p>}</div>)}</div>
            <p className="mt-7 flex items-center gap-2 text-xs text-white/40"><span className="h-2 w-2 rounded-full bg-emerald-400"/> Premier échange sans engagement</p>
          </div>
          <form data-testid="contact-form" onSubmit={submit} className="rounded-[26px] border border-white/10 bg-[#1B2230]/90 p-6 backdrop-blur sm:p-8">
            <div className="mb-7 flex items-center justify-between gap-3"><div><p className="text-lg font-extrabold">Parlons de votre besoin</p><p className="mt-1 text-xs text-white/40">Les champs marqués * sont obligatoires.</p></div><span className="flex h-10 w-10 items-center justify-center rounded-full bg-royal/25 text-[#9BB9FF]"><Send className="h-4 w-4"/></span></div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div><label htmlFor="c-name" className={labelCls}>Votre nom *</label><input id="c-name" data-testid="contact-form-name" required minLength={2} value={form.name} onChange={set("name")} placeholder="Nom et prénom" className={inputCls} autoComplete="name"/></div>
              <div><label htmlFor="c-phone" className={labelCls}>Téléphone</label><input id="c-phone" data-testid="contact-form-phone" type="tel" value={form.phone} onChange={set("phone")} placeholder="06 12 34 56 78" className={inputCls} autoComplete="tel"/></div>
              <div className="sm:col-span-2"><label htmlFor="c-email" className={labelCls}>Votre e-mail *</label><input id="c-email" data-testid="contact-form-email" type="email" required value={form.email} onChange={set("email")} placeholder="vous@exemple.fr" className={inputCls} autoComplete="email"/></div>
              <div className="sm:col-span-2"><label htmlFor="c-service" className={labelCls}>Votre projet concerne</label><select id="c-service" data-testid="contact-form-service-select" value={form.service} onChange={set("service")} className={`${inputCls} appearance-none`}><option value="" className="bg-[#1B2230]">Choisir une prestation…</option>{SERVICE_OPTIONS.map(s=><option key={s} value={s} className="bg-[#1B2230]">{s}</option>)}</select></div>
              <div className="sm:col-span-2"><label htmlFor="c-message" className={labelCls}>Quelques mots sur votre besoin *</label><textarea id="c-message" data-testid="contact-form-message" required minLength={5} value={form.message} onChange={set("message")} placeholder="Je souhaite créer un site pour présenter mon activité…" rows={5} className={`${inputCls} resize-y`}/></div>
            </div>
            <button data-testid="contact-form-submit-button" type="submit" className="group mt-6 flex w-full items-center justify-between rounded-full bg-royal px-6 py-4 text-sm font-extrabold text-white transition-all hover:-translate-y-0.5 hover:bg-[#477EF0]"><span>Préparer mon e-mail</span><ArrowUpRight className="h-5 w-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"/></button>
            <p className="mt-4 text-center text-[11px] leading-relaxed text-white/35">Votre application de messagerie s'ouvrira avec le message prérempli. Vous pourrez le relire avant de l'envoyer.</p>
          </form>
        </div>
      </div></Reveal>
    </div>
  </section>;
}
