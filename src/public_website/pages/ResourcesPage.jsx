import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, Search } from "lucide-react";
import { resources } from "../data/portalData";
import ResourcesFAQSection from "../components/sections/resources/ResourcesFAQSection";
import InquiryForm from "../components/portal/InquiryForm";
const ResourcesPage = () => {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All resources");
  const categories = [
    "All resources",
    ...new Set(resources.map((item) => item.tag)),
  ];
  const filtered = useMemo(
    () =>
      resources.filter(
        (item) =>
          (category === "All resources" || item.tag === category) &&
          `${item.title} ${item.description} ${item.audience}`
            .toLowerCase()
            .includes(query.toLowerCase()),
      ),
    [query, category],
  );
  useEffect(() => {
    document.title = "Learning Resources | ScaleZen Foundation";
  }, []);
  return (
    <>
      <section className="bg-off-white px-4 pb-16 pt-16 sm:px-6 lg:px-8 lg:pb-24">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl navbar-hide">
            <p className="text-sm font-semibold uppercase tracking-[.16em] text-teal">
              Learning library
            </p>
            <h1 className="mt-4 text-4xl font-bold leading-tight text-navy sm:text-5xl">
              Useful learning guidance, in one place.
            </h1>
            <p className="mt-5 text-base leading-8 text-slate-600">
              Explore sample study guides and practical learning resources for
              students, parents and guardians. This library uses demonstration
              content during Phase 1.
            </p>
          </div>
          <div className="mt-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="relative w-full md:max-w-md">
              <Search
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                size={18}
              />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search learning resources"
                className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-4 text-sm outline-none focus:border-teal"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {categories.map((item) => (
                <button
                  key={item}
                  onClick={() => setCategory(item)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold ${category === item ? "bg-teal text-white" : "border border-slate-200 bg-white text-slate-600 hover:border-teal"}`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
          <p className="mt-6 text-xs text-slate-500">
            Showing {filtered.length} of {resources.length} resources
          </p>
          <div className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item, index) => (
              <article
                key={item.id}
                className="flex min-h-72 flex-col rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-light-teal px-3 py-1.5 text-xs font-semibold text-teal">
                    {item.tag}
                  </span>
                  <span className="text-xs text-slate-400">0{index + 1}</span>
                </div>
                <div className="mt-7 flex h-11 w-11 items-center justify-center rounded-xl bg-mint text-teal">
                  <BookOpen />
                </div>
                <h2 className="mt-5 text-xl font-bold text-navy">
                  {item.title}
                </h2>
                <p className="mt-3 flex-1 text-sm leading-7 text-slate-600">
                  {item.description}
                </p>
                <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                  <span className="text-xs text-slate-500">{item.type}</span>
                  <Link
                    to={`/resources/${item.slug}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-teal"
                  >
                    Read guide <ArrowRight size={15} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
          {filtered.length === 0 && (
            <div className="mt-10 rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center text-sm text-slate-500">
              No resources match your search. Try a different keyword or
              category.
            </div>
          )}
        </div>
      </section>
      <ResourcesFAQSection />
      <InquiryForm
        type="Resource enquiry"
        title="Looking for a specific resource?"
        description="Tell us what learning material would be useful. Your message is saved locally as demo data only."
        topics={[
          "Exam preparation material",
          "Study planning",
          "Parent guidance",
          "Digital learning",
          "Other",
        ]}
      />
    </>
  );
};
export default ResourcesPage;
