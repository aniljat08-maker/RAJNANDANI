import { FormEvent, useState } from "react";
import Field, { input } from "./Field";
import { links } from "../data/siteConfig";

export default function ContactForm() {
  const [f, set] = useState({ name: "", mobile: "", message: "" });
  const [error, setError] = useState("");
  const msg = `Naam: ${f.name}\nMobile: ${f.mobile}\nMessage: ${f.message}`;
  const valid = () => {
    const ok = f.name.trim() && f.message.trim() && /^(\+?91)?[6-9]\d{9}$/.test(f.mobile.replace(/[\s-]/g, ""));
    setError(ok ? "" : "Naam, sahi 10 digit mobile aur message daalein");
    return !!ok;
  };
  const submit = (e: FormEvent) => { e.preventDefault(); if (valid()) window.open(links.whatsapp(msg), "_blank", "noopener"); };
  const bind = (k: keyof typeof f) => ({
    value: f[k], className: input,
    onChange: (e: { target: { value: string } }) => set({ ...f, [k]: e.target.value }),
  });
  return (
    <form onSubmit={submit} noValidate className="glass space-y-4 p-5">
      <h2 className="text-2xl font-extrabold">Message bhejein</h2>
      <Field label="Naam"><input {...bind("name")} /></Field>
      <Field label="Mobile"><input type="tel" {...bind("mobile")} /></Field>
      <Field label="Message"><textarea rows={3} {...bind("message")} /></Field>
      {error && <p role="alert" className="text-saffron">{error}</p>}
      <div className="flex flex-wrap gap-3">
        <button className="btn-primary">WhatsApp se bhejein</button>
        <button type="button" className="btn-ghost" onClick={() => { if (valid()) window.location.href = links.mail("Website enquiry", msg); }}>Email se bhejein</button>
      </div>
    </form>
  );
}
