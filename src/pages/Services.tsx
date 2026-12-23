import { Link } from "react-router-dom";
import { services } from "../data/siteConfig";

export default function Services() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-14">
      <h1 className="text-4xl font-extrabold">Hamari services</h1>
      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        {services.map((s) => (
          <article key={s.title} className="glass p-6">
            <h2 className="text-2xl font-extrabold text-saffron">{s.title}</h2>
            <p className="mt-2 text-white/75">{s.text}</p>
          </article>
        ))}
      </div>
      <Link to="/book" className="btn-primary mt-8">New Booking</Link>
    </section>
  );
}
