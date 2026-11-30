import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Bell, CalendarDays } from "lucide-react";
const updates = [
  {
    date: "November 2026",
    tag: "Website preview",
    title: "ScaleZen Foundation public website is being prepared",
    description:
      "The public website frontend is being developed in stages. Programme, application and tracking screens currently use demonstration data.",
  },
  {
    date: "To be announced",
    tag: "Programme update",
    title: "Educational initiative details will be published after review",
    description:
      "Target classes, eligibility, learning medium, available capacity and application dates will be confirmed before a programme is marked open.",
  },
  {
    date: "To be announced",
    tag: "Community update",
    title: "School and volunteer participation routes are being prepared",
    description:
      "Schools and individuals can preview the expression-of-interest forms. These submissions remain local demo records until a backend is connected.",
  },
];
const UpdatesPage = () => {
  useEffect(() => {
    document.title = "News & Updates | ScaleZen Foundation";
  }, []);
  return (
    <section className="bg-off-white px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[.16em] text-teal">
            News & announcements
          </p>
          <h1 className="mt-4 text-4xl font-bold leading-tight text-navy sm:text-5xl">
            Updates from the Foundation.
          </h1>
          <p className="mt-5 text-base leading-8 text-slate-600">
            A central place for programme notices, application announcements and
            public updates. Items shown here are sample content for the frontend
            phase.
          </p>
        </div>
        <div className="mt-12 space-y-4">
          {updates.map((item, index) => (
            <article
              key={item.title}
              className="grid gap-5 rounded-2xl border border-slate-200 bg-white p-6 sm:grid-cols-[150px_1fr] sm:p-8"
            >
              <div>
                <span className="inline-flex items-center gap-2 text-xs font-semibold text-teal">
                  <CalendarDays size={14} />
                  {item.date}
                </span>
                <p className="mt-3 text-xs font-bold uppercase tracking-wider text-slate-400">
                  0{index + 1}
                </p>
              </div>
              <div>
                <span className="rounded-full bg-light-teal px-3 py-1.5 text-xs font-semibold text-teal">
                  {item.tag}
                </span>
                <h2 className="mt-4 text-xl font-bold text-navy">
                  {item.title}
                </h2>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link
            to="/programs"
            className="inline-flex items-center gap-2 rounded-full bg-teal px-5 py-3 text-sm font-semibold text-white"
          >
            View programmes <ArrowRight size={15} />
          </Link>
          <Link
            to="/exam-calendar"
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-navy"
          >
            <Bell size={15} /> Exam calendar
          </Link>
        </div>
      </div>
    </section>
  );
};
export default UpdatesPage;
