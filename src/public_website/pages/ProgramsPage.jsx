import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BookOpen,
  GraduationCap,
  MapPin,
  SlidersHorizontal,
  Users,
  X,
} from "lucide-react";
import { programs } from "../data/portalData";
import InquiryForm from "../components/portal/InquiryForm";
import ProgramsFAQSection from "../components/sections/programs/ProgramsFAQSection";
const initialFilters = { className: "", exam: "", medium: "", location: "" };
const ProgramsPage = () => {
  const [filters, setFilters] = useState(initialFilters);
  useEffect(() => {
    document.title = "Educational Programmes | ScaleZen Foundation";
  }, []);
  const filtered = useMemo(
    () =>
      programs.filter(
        (item) =>
          (!filters.className || item.classes.includes(filters.className)) &&
          (!filters.exam || item.exam === filters.exam) &&
          (!filters.medium || item.medium.includes(filters.medium)) &&
          (!filters.location ||
            item.locations.some((loc) =>
              loc.toLowerCase().includes(filters.location.toLowerCase()),
            )),
      ),
    [filters],
  );
  const update = (key, value) =>
    setFilters((prev) => ({ ...prev, [key]: value }));
  const control =
    "w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm text-slate-700 outline-none focus:border-teal focus:ring-4 focus:ring-teal/10";
  return (
    <>
      <section className=" bg-off-white  px-4 pb-16 pt-16 sm:px-6 lg:px-8 lg:pb-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid navbar-hide gap-10 lg:grid-cols-[1fr_.7fr] lg:items-end">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-[.16em] text-teal">
                Our programmes
              </p>
              <h1 className="mt-4 text-4xl font-bold leading-tight text-navy sm:text-5xl">
                Learning support built around students.
              </h1>
              <p className="mt-5 text-base leading-8 text-slate-600">
                Explore the educational initiatives being developed by ScaleZen
                Foundation. Each programme page explains its intended audience,
                proposed support and sample application journey.
              </p>
            </div>
            <div className="rounded-2xl bg-navy p-6 text-white">
              <GraduationCap className="text-gold" size={30} />
              <h2 className="mt-5 text-xl font-bold">Programme status</h2>
              <p className="mt-2 text-sm leading-7 text-white/70">
                The initiatives below are demonstration previews. Eligibility,
                application dates, learning medium and available seats will be
                confirmed when each programme is formally approved and ready.
              </p>
            </div>
          </div>
          <div className="mt-12 rounded-3xl border border-slate-200 bg-white p-5 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <SlidersHorizontal size={18} className="text-teal" />
                <h2 className="font-bold text-navy">Find a programme</h2>
              </div>
              <button
                onClick={() => setFilters(initialFilters)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal hover:text-dark-teal"
              >
                <X size={14} /> Clear filters
              </button>
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <label
                  htmlFor="filter-class"
                  className="mb-2 block text-xs font-semibold text-slate-600"
                >
                  Class
                </label>
                <select
                  id="filter-class"
                  className={control}
                  value={filters.className}
                  onChange={(e) => update("className", e.target.value)}
                >
                  <option value="">All classes</option>
                  {[
                    "Class 5",
                    "Class 6",
                    "Class 7",
                    "Class 8",
                    "Class 9",
                    "Class 10",
                  ].map((x) => (
                    <option key={x}>{x}</option>
                  ))}
                </select>
              </div>
              <div>
                <label
                  htmlFor="filter-exam"
                  className="mb-2 block text-xs font-semibold text-slate-600"
                >
                  Exam / focus
                </label>
                <select
                  id="filter-exam"
                  className={control}
                  value={filters.exam}
                  onChange={(e) => update("exam", e.target.value)}
                >
                  <option value="">All focus areas</option>
                  {[...new Set(programs.map((p) => p.exam))].map((x) => (
                    <option key={x}>{x}</option>
                  ))}
                </select>
              </div>
              <div>
                <label
                  htmlFor="filter-medium"
                  className="mb-2 block text-xs font-semibold text-slate-600"
                >
                  Learning medium
                </label>
                <select
                  id="filter-medium"
                  className={control}
                  value={filters.medium}
                  onChange={(e) => update("medium", e.target.value)}
                >
                  <option value="">All media</option>
                  <option>English</option>
                  <option>Marathi</option>
                </select>
              </div>
              <div>
                <label
                  htmlFor="filter-location"
                  className="mb-2 block text-xs font-semibold text-slate-600"
                >
                  Location
                </label>
                <select
                  id="filter-location"
                  className={control}
                  value={filters.location}
                  onChange={(e) => update("location", e.target.value)}
                >
                  <option value="">All locations</option>
                  <option value="Maharashtra">Maharashtra</option>
                  <option value="Remote">Remote access</option>
                  <option value="To be confirmed">To be confirmed</option>
                </select>
              </div>
            </div>
            <p className="mt-4 text-xs text-slate-500">
              {filtered.length} programme{filtered.length === 1 ? "" : "s"}{" "}
              match your filters. Details shown are indicative, not final
              eligibility.
            </p>
          </div>
          <div className="mt-7 grid gap-5 lg:grid-cols-2">
            {filtered.map((item, index) => (
              <article
                key={item.id}
                className="grid gap-6 rounded-3xl border border-slate-200 bg-white p-6 sm:grid-cols-[auto_1fr] sm:p-8"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-light-teal text-teal">
                  <span className="text-lg font-bold">0{index + 1}</span>
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-teal">
                      {item.category}
                    </span>
                    <span className="rounded-full bg-amber-50 px-2.5 py-1 text-[10px] font-semibold text-amber-800">
                      Preview
                    </span>
                  </div>
                  <h2 className="mt-3 text-xl font-bold text-navy">
                    {item.title}
                  </h2>
                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {item.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-4 text-xs text-slate-500">
                    <span className="inline-flex items-center gap-1.5">
                      <Users size={14} />
                      {item.audience}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <BookOpen size={14} />
                      {item.format}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin size={14} />
                      {item.locations[0]}
                    </span>
                  </div>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <Link
                      to={`/programs/${item.slug}`}
                      className="inline-flex items-center gap-2 rounded-full bg-teal px-5 py-2.5 text-sm font-semibold text-white hover:bg-dark-teal"
                    >
                      View programme <ArrowRight size={15} />
                    </Link>
                    <Link
                      to={`/apply/${item.slug}`}
                      className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-5 py-2.5 text-sm font-semibold text-navy hover:border-teal"
                    >
                      Try demo application
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
          {filtered.length === 0 && (
            <div className="mt-7 rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
              <p className="font-semibold text-navy">
                No programmes match those filters.
              </p>
              <button
                onClick={() => setFilters(initialFilters)}
                className="mt-3 text-sm font-semibold text-teal underline"
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      </section>
      <ProgramsFAQSection />
      <InquiryForm
        type="Programme enquiry"
        title="Not sure which programme fits?"
        description="Send a question about the proposed initiatives. This demo form saves a local enquiry record only."
        topics={[
          "Navodaya preparation",
          "Scholarship preparation",
          "Digital learning",
          "Student guidance",
          "Other",
        ]}
      />
    </>
  );
};
export default ProgramsPage;
