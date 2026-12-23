import { lazy } from "react";
import { Link } from "react-router-dom";
import TiltCard from "../components/TiltCard";
import Safe3D from "../components/three/Safe3D";
import Fallback from "../components/three/Fallback";
import { use3D } from "../lib/use3D";
import { vehicles } from "../data/siteConfig";

const VehicleScene = lazy(() => import("../components/three/VehicleScene"));

export default function Fleet() {
  const show3D = use3D();
  return (
    <section className="mx-auto max-w-6xl px-4 py-14">
      <h1 className="text-4xl font-extrabold">Apni gaadi chunein</h1>
      <p className="mt-2 text-white/70">Rates approximate hain. Final price may vary.</p>
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {vehicles.map((v) => {
          const flat = <Fallback label={v.name} />;
          return (
            <TiltCard key={v.id}>
              <div className="h-52" role="img" aria-label={`${v.name} illustration`}>
                {show3D ? <Safe3D fallback={flat}><VehicleScene id={v.id} modelPath={v.modelPath} /></Safe3D> : flat}
              </div>
              <h2 className="mt-4 text-2xl font-extrabold">{v.name}</h2>
              <dl className="my-3 space-y-1 text-white/80">
                <div><dt className="inline font-semibold">Capacity: </dt><dd className="inline">{v.capacity}</dd></div>
                <div><dt className="inline font-semibold">Best for: </dt><dd className="inline">{v.bestFor}</dd></div>
                <div><dt className="inline font-semibold">Starting: </dt><dd className="inline text-saffron">₹{v.baseFare} se (approx.)</dd></div>
              </dl>
              <Link to={`/book?vehicle=${v.id}`} className="btn-primary w-full">Book This Vehicle</Link>
            </TiltCard>
          );
        })}
      </div>
    </section>
  );
}
