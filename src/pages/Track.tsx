import { FormEvent, lazy, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { CheckCircle2, Circle } from "lucide-react";
import { input } from "../components/Field";
import { loadBookings } from "../lib/bookings";
import Safe3D from "../components/three/Safe3D";
import { use3D } from "../lib/use3D";
import { links } from "../data/siteConfig";

const RouteScene = lazy(() => import("../components/three/RouteScene"));
const steps = ["Booking Confirmed", "Vehicle Assigned", "In Transit", "Delivered"];

export default function Track() {
  const show3D = use3D();
  const [q, setQ] = useSearchParams();
  const ref = (q.get("ref") ?? "").trim().toUpperCase();
  const [text, setText] = useState(ref);
  const all = loadBookings();
  const found = all.find((b) => b.ref === ref);
  // DEMO: har 2 minute mein agla step. Real tracking ke liye API se status laayein.
  const stage = found ? Math.min(3, Math.floor((Date.now() - found.createdAt) / 120000)) : 0;
  const submit = (e: FormEvent) => { e.preventDefault(); setQ({ ref: text.trim().toUpperCase() }); };

  return (
    <section className="mx-auto max-w-xl px-4 py-14">
      <h1 className="text-4xl font-extrabold">Track booking</h1>
      <form onSubmit={submit} className="mt-6 flex items-end gap-2">
        <label className="flex-1 font-semibold">Booking reference
          <input className={input} value={text} onChange={(e) => setText(e.target.value)} placeholder="LOG-YYYYMMDD-XXXX" list="refs" />
        </label>
        <datalist id="refs">{all.map((b) => <option key={b.ref} value={b.ref} />)}</datalist>
        <button className="btn-primary">Track</button>
      </form>
      {ref && !found && <p role="alert" className="mt-4">Yeh reference is device par saved nahi hai. <a className="text-electric underline" href={links.whatsapp(`Booking status: ${ref}`)}>WhatsApp par poochhein</a></p>}
      {found && (
        <div className="glass mt-6 p-5">
          <p className="rounded-lg bg-saffron p-3 font-semibold text-night">Demo status hai, live tracking nahi. Asli status WhatsApp par confirm karein.</p>
          <p className="my-3">{found.vehicle}: {found.pickup} se {found.drop}, {found.date}</p>
          {show3D && <div className="mb-4 h-56" aria-hidden><Safe3D fallback={null}><RouteScene stage={stage} /></Safe3D></div>}
          <ol className="space-y-3">
            {steps.map((s, i) => (
              <li key={s} aria-current={i === stage ? "step" : undefined} className={`flex gap-3 ${i <= stage ? "text-white" : "text-white/40"}`}>
                {i <= stage ? <CheckCircle2 className="text-electric" aria-hidden /> : <Circle aria-hidden />}{s}
              </li>
            ))}
          </ol>
          <a className="btn-ghost mt-4" href={links.whatsapp(`Booking status: ${found.ref}`)}>Status poochhein</a>
        </div>
      )}
    </section>
  );
}
