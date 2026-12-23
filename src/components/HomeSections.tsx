import { testimonials, whyUs } from "../data/siteConfig";

export default function HomeSections() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-4 pt-16">
        <h2 className="text-3xl font-extrabold">Why choose us</h2>
        <div className="road my-4 max-w-40" aria-hidden />
        <dl className="grid gap-6 sm:grid-cols-2">
          {whyUs.map((w) => (
            <div key={w.title} className="border-l-4 border-electric pl-4">
              <dt className="font-display text-xl">{w.title}</dt>
              <dd className="text-white/70">{w.text}</dd>
            </div>
          ))}
        </dl>
      </section>
      <section className="mx-auto max-w-6xl px-4 pt-16">
        <h2 className="text-3xl font-extrabold">Sample reviews</h2>
        <p className="text-white/60">Yeh placeholder text hai, asli customer reviews nahi.</p>
        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          {testimonials.map((t) => (
            <figure key={t.name} className="glass p-6">
              <blockquote className="text-lg">{t.text}</blockquote>
              <figcaption className="mt-3 text-white/60">{t.name}</figcaption>
            </figure>
          ))}
        </div>
      </section>
    </>
  );
}
