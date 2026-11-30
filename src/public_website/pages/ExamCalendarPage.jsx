import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CalendarDays, Info } from "lucide-react";
const events = [
  {
    name: "Navodaya entrance examination",
    className: "Class 5",
    date: "Official date to be announced",
    note: "Refer to the official examination authority for confirmed dates.",
  },
  {
    name: "School scholarship examinations",
    className: "Class 5 and Class 8",
    date: "Official date to be announced",
    note: "Dates and eligibility depend on the relevant state notification.",
  },
  {
    name: "Foundation programme application windows",
    className: "Eligible classes to be confirmed",
    date: "To be announced",
    note: "Foundation application dates will appear here only after programme approval.",
  },
];
const ExamCalendarPage = () => {
  const [filter, setFilter] = useState("All events");
  useEffect(() => {
    document.title = "Exam Calendar | ScaleZen Foundation";
  }, []);
  const filtered = events.filter(
    (e) => filter === "All events" || e.className.includes(filter),
  );
  return (
    <section className="bg-off-white px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[.16em] text-teal">
            Important dates
          </p>
          <h1 className="mt-4 text-4xl font-bold leading-tight text-navy sm:text-5xl">
            Exam & application calendar.
          </h1>
          <p className="mt-5 text-base leading-8 text-slate-600">
            Use this page to find examination and programme application
            announcements. Dates are not invented; official dates will be added
            after confirmation.
          </p>
        </div>
        <div className="mt-10 flex flex-wrap gap-2">
          {["All events", "Class 5", "Class 8"].map((item) => (
            <button
              key={item}
              onClick={() => setFilter(item)}
              className={`rounded-full px-4 py-2 text-xs font-semibold ${filter === item ? "bg-teal text-white" : "border border-slate-200 bg-white text-slate-600"}`}
            >
              {item}
            </button>
          ))}
        </div>
        <div className="mt-7 space-y-4">
          {filtered.map((event) => (
            <article
              key={event.name}
              className="flex flex-col gap-5 rounded-2xl border border-slate-200 bg-white p-6 sm:flex-row sm:items-center sm:p-8"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-light-teal text-teal">
                <CalendarDays size={23} />
              </div>
              <div className="flex-1">
                <h2 className="text-lg font-bold text-navy">{event.name}</h2>
                <p className="mt-1 text-sm text-slate-500">{event.className}</p>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  {event.note}
                </p>
              </div>
              <div className="rounded-xl bg-off-white px-5 py-4 sm:min-w-52">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Date
                </p>
                <p className="mt-1 text-sm font-bold text-teal">{event.date}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-8 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm leading-6 text-amber-900">
          <Info size={18} className="mt-0.5 shrink-0" />
          <p>
            Always verify examination dates through the official examination
            authority. This calendar is a website demonstration and is not an
            official exam notification.
          </p>
        </div>
        <Link
          to="/updates"
          className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-teal"
        >
          See all updates <ArrowRight size={16} />
        </Link>
      </div>
    </section>
  );
};
export default ExamCalendarPage;
