import { lazy, useState } from "react";
import { Link } from "react-router-dom";
import TiltCard from "../components/TiltCard";
import Safe3D from "../components/three/Safe3D";
import Fallback from "../components/three/Fallback";
import { use3D } from "../lib/use3D";
import { vehicles } from "../data/siteConfig";

const VehicleScene = lazy(() => import("../components/three/VehicleScene"));

function VehicleCard({ v, show3D }: { v: (typeof vehicles)[number]; show3D: boolean }) {
  const [hover, setHover] = useState(false);
  const [pinned, setPinned] = useState(false);
  const active = hover || pinned;
  const flat = <Fallback label={v.name} />;
  return (
    <TiltCard>
      <div onPointerEnter={(e) => e.pointerType === "mouse" && setHover(true)} onPointerLeave={() => setHover(false)}>
        <div className="relative h-56">
          {show3D ? <Safe3D fallback={flat}><VehicleScene id={v.id} modelPath={v.modelPath} active={active} /></Safe3D> : flat}
          <div aria-hidden className={`pointer-events-none absolute inset-x-0 bottom-0 rounded-lg bg-night/85 p-2 text-sm transition ${active ? "opacity-100" : "opacity-0"}`}>
            {v.capacity}. {v.bestFor}.
          </div>
        </div>
      </div>
      <h2 className="mt-4 text-2xl font-extrabold">{v.name}</h2>
      <p className="text-white/80">{v.capacity}. Best for: {v.bestFor}.</p>
      <p className="my-2 text-saffron">₹{v.baseFare} se shuru (approx.)</p>
      <div className="flex flex-wrap gap-3">
        <Link to={`/book?vehicle=${v.id}`} className="btn-primary">Book This Vehicle</Link>
        {show3D && <button type="button" className="btn-ghost" aria-pressed={pinned} aria-label={`${v.name} 3D model ghumayein`} onClick={() => setPinned(!pinned)}>{pinned ? "Rokein" : "360° ghumayein"}</button>}
      </div>
    </TiltCard>
  );
}

export default function Fleet() {
  const show3D = use3D();
  return (
    <section className="mx-auto max-w-6xl px-4 py-14">
      <h1 className="text-4xl font-extrabold">Apni gaadi chunein</h1>
      <p className="mt-2 text-white/70">Rates approximate hain. Final price may vary.</p>
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {vehicles.map((v) => <VehicleCard key={v.id} v={v} show3D={show3D} />)}
      </div>
    </section>
  );
}
