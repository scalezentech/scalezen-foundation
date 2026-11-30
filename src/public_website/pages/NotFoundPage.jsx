import { Link } from "react-router-dom";
import { ArrowLeft, Search } from "lucide-react";
const NotFoundPage = () => (
  <section className="flex min-h-[65vh] items-center justify-center bg-off-white px-5 py-20">
    <div className="max-w-xl text-center">
      <p className="text-sm font-bold uppercase tracking-[.2em] text-teal">
        404 · Page not found
      </p>
      <h1 className="mt-4 text-4xl font-bold text-navy">
        This page doesn't exist.
      </h1>
      <p className="mt-4 text-sm leading-7 text-slate-600">
        The link may be incorrect or the page may have moved. Use the links
        below to continue.
      </p>
      <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
        <Link
          to="/"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-teal px-6 py-3 text-sm font-semibold text-white"
        >
          <ArrowLeft size={16} /> Back to home
        </Link>
        <Link
          to="/programs"
          className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-navy"
        >
          <Search size={16} /> Explore programmes
        </Link>
      </div>
    </div>
  </section>
);
export default NotFoundPage;
