import { useState } from "react";
import { Link } from "react-router-dom";
import Field, { input } from "../components/Field";
import { estimate, goodsTypes, vehicles } from "../data/siteConfig";

export default function Quote() {
  const [f, set] = useState({ vehicle: vehicles[0].id, km: "", goods: goodsTypes[0], pickup: "", drop: "" });
  const bind = (k: keyof typeof f) => ({
    value: f[k], className: input,
    onChange: (e: { target: { value: string } }) => set({ ...f, [k]: e.target.value }),
  });
  const km = Number(f.km);
  return (
    <section className="mx-auto max-w-2xl px-4 py-14">
      <h1 className="text-4xl font-extrabold">Price estimate</h1>
      <div className="glass mt-6 grid gap-4 p-5 sm:grid-cols-2">
        <Field label="Vehicle type"><select {...bind("vehicle")}>{vehicles.map((v) => <option key={v.id} value={v.id}>{v.name}</option>)}</select></Field>
        <Field label="Distance (km)"><input type="number" min="1" inputMode="decimal" {...bind("km")} /></Field>
        <Field label="Goods type"><select {...bind("goods")}>{goodsTypes.map((g) => <option key={g}>{g}</option>)}</select></Field>
        <Field label="Pickup city / area"><input {...bind("pickup")} /></Field>
        <Field label="Drop city / area"><input {...bind("drop")} /></Field>
      </div>
      <div className="glass mt-4 p-5" aria-live="polite">
        <p className="font-display text-3xl text-saffron">{km > 0 ? `₹${estimate(f.vehicle, km).toLocaleString("en-IN")} (approx.)` : "Distance daalein"}</p>
        <p className="mb-4 text-white/70">Sirf estimate hai, final price may vary.</p>
        <Link className="btn-primary" to={`/book?${new URLSearchParams({ vehicle: f.vehicle, goods: f.goods, pickup: f.pickup, drop: f.drop, km: f.km })}`}>Book Now</Link>
      </div>
    </section>
  );
}
