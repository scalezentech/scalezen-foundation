import { ShieldCheck, BookOpen } from "lucide-react";
const ImpactStoriesPolicySection = () => (
  <section className="bg-off-white px-4 py-16 sm:px-6 lg:px-8">
    <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[.7fr_1.3fr] lg:items-center">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[.16em] text-teal">
          Stories & reports
        </p>
        <h2 className="mt-3 text-3xl font-bold leading-tight text-navy">
          Evidence before claims.
        </h2>
        <p className="mt-4 text-sm leading-7 text-slate-600">
          Impact information will be published only when it can be verified and
          shared responsibly.
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <BookOpen className="text-teal" size={25} />
          <h3 className="mt-4 font-bold text-navy">Annual reports</h3>
          <p className="mt-2 text-sm leading-7 text-slate-600">
            Reports, activity summaries and programme outcomes will appear here
            after they are formally approved and available.
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <ShieldCheck className="text-teal" size={25} />
          <h3 className="mt-4 font-bold text-navy">
            Stories & activity gallery
          </h3>
          <p className="mt-2 text-sm leading-7 text-slate-600">
            Learner stories, activity photographs and testimonials will be
            published only with appropriate consent, privacy safeguards and
            factual verification.
          </p>
        </div>
      </div>
    </div>
  </section>
);
export default ImpactStoriesPolicySection;
