import { Suspense, useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { Menu, MessageCircle, Phone, Truck, X } from "lucide-react";
import { motion } from "framer-motion";
import { company, links, nav, serviceAreas, social } from "../data/siteConfig";

export default function Layout() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => { setOpen(false); window.scrollTo(0, 0);
    const page = nav.find((n) => n.to === pathname)?.label;
    document.title = page && pathname !== "/" ? `${page} | ${company.name}` : `${company.name} | Loading Vehicle Booking in ${company.city}`;
  }, [pathname]);

  const menu = nav.map((n) => (
    <NavLink key={n.to} to={n.to} end
      className={({ isActive }) => `py-2 ${isActive ? "text-saffron" : "text-white/80 hover:text-white"}`}>
      {n.label}
    </NavLink>
  ));

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only">Skip to content</a>
      <header className="sticky top-0 z-40 border-b border-white/10 bg-night/85 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
          <Link to="/" className="flex items-center gap-2 font-display text-lg font-extrabold">
            <Truck className="text-saffron" aria-hidden /> Rajnandani
          </Link>
          <nav aria-label="Main" className="hidden gap-5 lg:flex">{menu}</nav>
          <div className="flex gap-2">
            <a href={links.call} className="btn-ghost !hidden sm:!inline-flex"><Phone size={18} aria-hidden />Call</a>
            <a href={links.whatsapp()} target="_blank" rel="noreferrer" className="btn-primary !hidden sm:!inline-flex">WhatsApp</a>
            <button className="btn-ghost lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menu">
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        {open && <nav aria-label="Mobile" className="flex flex-col px-4 pb-4 lg:hidden">{menu}</nav>}
      </header>

      <main id="main">
        <Suspense fallback={<div role="status" aria-label="Loading page" className="mx-auto my-14 h-72 max-w-6xl animate-pulse rounded-2xl bg-white/5" />}>
          <motion.div key={pathname} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}><Outlet /></motion.div>
        </Suspense>
      </main>

      <footer className="mt-16 border-t border-white/10 px-4 pb-28 pt-8 sm:pb-8">
        <div className="mx-auto max-w-6xl space-y-2 text-white/70">
          <p className="font-display text-xl text-white">{company.name}</p>
          <p>{company.address}</p>
          <p>Service area: {serviceAreas.join(", ")}. Open {company.hours}.</p>
          <nav aria-label="Footer" className="flex flex-wrap gap-4">{menu}</nav>
          <p className="flex gap-4">{social.map((s) => s.url ? <a key={s.label} href={s.url}>{s.label}</a> : <span key={s.label}>{s.label}</span>)}</p>
          <p>© {new Date().getFullYear()} {company.name}</p>
        </div>
      </footer>

      <div className="fixed inset-x-3 bottom-3 z-50 grid grid-cols-2 gap-3 sm:hidden">
        <a href={links.call} className="btn bg-electric text-night"><Phone size={18} aria-hidden />Call</a>
        <a href={links.whatsapp()} target="_blank" rel="noreferrer" className="btn bg-green-500 text-night"><MessageCircle size={18} aria-hidden />WhatsApp</a>
      </div>
    </>
  );
}
