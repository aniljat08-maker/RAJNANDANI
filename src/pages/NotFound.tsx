import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="px-4 py-24 text-center">
      <h1 className="mb-6 text-4xl font-extrabold">Page nahi mila</h1>
      <Link className="btn-primary" to="/">Home par jaayein</Link>
    </section>
  );
}
