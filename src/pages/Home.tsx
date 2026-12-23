import { Link } from "react-router-dom";
import { lazy } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Safe3D from "../components/three/Safe3D";
import Fallback from "../components/three/Fallback";
import { use3D } from "../lib/use3D";
import { company } from "../data/siteConfig";

const HeroScene = lazy(() => import("../components/three/HeroScene"));

import HomeSections from "../components/HomeSections";

export default function Home() {
  const show3D = use3D();
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, reduce ? 0 : 60]);
  const flat = <Fallback label="Delivery truck on a road" />;
  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-br from-night via-deck to-night">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 md:grid-cols-2 md:py-24">
          <div>
            <h1 className="text-5xl font-extrabold leading-tight md:text-6xl">Maal tayyar hai? Gaadi hum bhejenge.</h1>
            <p className="mt-4 text-lg text-white/75">{company.city} mein loading vehicle booking aur delivery, {company.hours}.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/book" className="btn-primary">New Booking</Link>
              <Link to="/quote" className="btn-ghost">Get Quote</Link>
            </div>
          </div>
          <motion.div style={{ y }} className="glass h-72 overflow-hidden md:h-[26rem]">
            {show3D ? <Safe3D fallback={flat}><HeroScene /></Safe3D> : flat}
          </motion.div>
        </div>
      </section>
      <ul className="mx-auto grid max-w-6xl gap-4 px-4 pt-10 sm:grid-cols-3">
        {["Fast booking", "Verified vehicles", "24 hour support"].map((t) => (
          <li key={t} className="glass p-5 font-display text-xl">{t}</li>
        ))}
      </ul>
      <HomeSections />
    </>
  );
}
