import { FormEvent, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import Field, { input } from "../components/Field";
import { newRef, saveBooking, today } from "../lib/bookings";
import { lazy } from "react";
import Safe3D from "../components/three/Safe3D";
import { use3D } from "../lib/use3D";
import { estimate, goodsTypes, links, vehicles } from "../data/siteConfig";

const ParcelScene = lazy(() => import("../components/three/ParcelScene"));

const labels = {
  name: "Customer name", mobile: "Mobile number", pickup: "Pickup address", drop: "Delivery address",
  vehicle: "Vehicle type", goods: "Goods type", weight: "Weight (kg)", date: "Booking date", notes: "Notes (optional)",
};
type Key = keyof typeof labels;
type Form = Record<Key, string>;

function validate(f: Form) {
  const e: Partial<Form> = {};
  (Object.keys(labels) as Key[]).forEach((k) => { if (k !== "notes" && !f[k].trim()) e[k] = "Yeh field zaroori hai"; });
  if (f.mobile && !/^(\+?91)?[6-9]\d{9}$/.test(f.mobile.replace(/[\s-]/g, ""))) e.mobile = "Sahi 10 digit mobile number daalein";
  if (f.weight && !(Number(f.weight) > 0)) e.weight = "Weight 0 se zyada hona chahiye";
  if (f.date && f.date < today()) e.date = "Aaj ya aage ki date chunein";
  return e;
}

export default function Book() {
  const [q] = useSearchParams();
  const km = Number(q.get("km")) || 0;
  const show3D = use3D();
  const [f, set] = useState<Form>({
    name: "", mobile: "", pickup: q.get("pickup") ?? "", drop: q.get("drop") ?? "",
    vehicle: vehicles.find((v) => v.id === q.get("vehicle"))?.id ?? vehicles[0].id,
    goods: goodsTypes.find((g) => g === q.get("goods")) ?? goodsTypes[0],
    weight: "", date: today(), notes: "",
  });
  const [errors, setErrors] = useState<Partial<Form>>({});
  const [done, setDone] = useState<{ ref: string; msg: string; saved: boolean } | null>(null);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const found = validate(f);
    setErrors(found);
    if (Object.keys(found).length) return;
    const ref = newRef();
    const vehicle = vehicles.find((v) => v.id === f.vehicle)!.name;
    const msg = [`New booking request: ${ref}`,
      ...(Object.keys(labels) as Key[]).map((k) => `${labels[k]}: ${k === "vehicle" ? vehicle : f[k] || "-"}`), ...(km > 0 ? [`Estimate (${km} km): Rs ${estimate(f.vehicle, km)} approx.`] : [])].join("\n");
    const saved = saveBooking({ ref, vehicle, pickup: f.pickup, drop: f.drop, date: f.date, createdAt: Date.now() });
    setDone({ ref, msg, saved });
    // Optional Google Sheets copy (README dekhein)
    const sheet = import.meta.env.VITE_SHEETS_URL;
    if (sheet) fetch(sheet, { method: "POST", mode: "no-cors", keepalive: true, body: JSON.stringify({ ref, ...f, vehicle }) }).catch(() => {});
    window.open(links.whatsapp(msg), "_blank", "noopener");
  };

  if (done) return (
    <section className="mx-auto max-w-xl px-4 py-16 text-center" aria-live="polite">
      {show3D && <div className="mx-auto h-36 w-36" aria-hidden><Safe3D fallback={null}><ParcelScene /></Safe3D></div>}
      <h1 className="text-3xl font-extrabold">Ek step baaki: WhatsApp mein Send dabayein</h1>
      <p className="my-4 font-display text-2xl text-saffron">{done.ref}</p>
      <p className="text-white/75">Booking tabhi confirm hogi jab hamari team reply karegi.{!done.saved && " Reference number note kar lein."}</p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <a className="btn-primary" href={links.whatsapp(done.msg)} target="_blank" rel="noreferrer">WhatsApp kholein</a>
        <a className="btn-ghost" href={links.mail(`Booking ${done.ref}`, done.msg)}>Email se bhejein</a>
        <Link className="btn-ghost" to={`/track?ref=${done.ref}`}>Track booking</Link>
      </div>
    </section>
  );

  const control = (k: Key) => {
    const p = {
      name: k, value: f[k], className: input, "aria-invalid": !!errors[k],
      onChange: (e: { target: { value: string } }) => set({ ...f, [k]: e.target.value }),
    };
    if (k === "vehicle") return <select {...p}>{vehicles.map((v) => <option key={v.id} value={v.id}>{v.name}</option>)}</select>;
    if (k === "goods") return <select {...p}>{goodsTypes.map((g) => <option key={g}>{g}</option>)}</select>;
    if (k === "pickup" || k === "drop" || k === "notes") return <textarea rows={2} {...p} />;
    const type = { mobile: "tel", weight: "number", date: "date", name: "text" }[k];
    return <input type={type} min={k === "date" ? today() : undefined} {...p} />;
  };

  return (
    <section className="mx-auto max-w-2xl px-4 py-14">
      <h1 className="text-4xl font-extrabold">New booking</h1>
      {km > 0 && <p className="mt-3 text-saffron">Estimate: ₹{estimate(f.vehicle, km).toLocaleString("en-IN")} ({km} km). Final price may vary.</p>}
      <form onSubmit={submit} noValidate className="glass mt-6 grid gap-4 p-5 sm:grid-cols-2">
        {(Object.keys(labels) as Key[]).map((k) => <Field key={k} label={labels[k]} error={errors[k]}>{control(k)}</Field>)}
        <button type="submit" className="btn-primary sm:col-span-2">Send booking on WhatsApp</button>
      </form>
    </section>
  );
}
