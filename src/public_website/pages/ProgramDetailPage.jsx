import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import {
  ArrowLeft,
  ArrowRight,
  BookOpenCheck,
  CheckCircle2,
  GraduationCap,
} from "lucide-react";
import { publicApi } from "../../services/foundationApi";
import { normalizePublicProgramme } from "../data/portalData";
import InquiryForm from "../components/portal/InquiryForm";

const ProgramDetailPage = () => {
  const { slug } = useParams();

  const { data: rawProgram, isPending } = useQuery({
    queryKey: ["public", "programme", slug],
    queryFn: () => publicApi.getProgramme(slug),
    enabled: Boolean(slug),
  });

  const program = normalizePublicProgramme(rawProgram);

  useEffect(() => {
    document.title = program
      ? `${program.title} | ScaleZen Foundation`
      : "Programme Not Found | ScaleZen Foundation";
  }, [program]);

  if (isPending) {
    return (
      <div className="px-6 py-24 text-center text-sm text-slate-500">
        Loading programme details...
      </div>
    );
  }

  if (!program) {
    return (
      <div className="px-6 py-24 text-center">
        <h1 className="text-3xl font-bold text-navy">Programme not found</h1>
        <Link to="/programs" className="mt-5 inline-flex text-teal">
          Back to programmes
        </Link>
      </div>
    );
  }

  return (
    <>
      <section className="bg-off-white px-4 pb-16 pt-14 sm:px-6 lg:px-8 lg:pb-24">
        <div className="mx-auto max-w-6xl">
          <Link
            to="/programs"
            className="inline-flex items-center gap-2 text-sm font-semibold text-teal"
          >
            <ArrowLeft size={16} /> All programmes
          </Link>
          <div className="mt-10 grid items-center gap-12 lg:grid-cols-[1fr_.85fr]">
            <div>
              <span className="rounded-full bg-light-teal px-4 py-2 text-xs font-bold uppercase tracking-wider text-teal">
                {program.category} · {program.status}
              </span>
              <h1 className="mt-6 text-4xl font-bold leading-tight text-navy sm:text-5xl">
                {program.title}
              </h1>
              <p className="mt-5 text-lg leading-8 text-slate-600">
                {program.longDescription}
              </p>
              <div className="mt-7 flex flex-wrap gap-3 navbar-hide">
                <Link
                  to={`/apply/${program.slug}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-teal px-6 py-3 font-semibold text-white hover:bg-dark-teal"
                >
                  Apply now <ArrowRight size={17} />
                </Link>
                <Link
                  to="/track-application"
                  className="rounded-xl border border-slate-200 bg-white px-6 py-3 font-semibold text-navy"
                >
                  Track application
                </Link>
              </div>
              <p className="mt-4 text-xs leading-6 text-slate-500">
                Applications are completely free of charge and reviewed based on
                programme eligibility and capacity.
              </p>
            </div>
            <div className="rounded-3xl bg-navy p-8 text-white sm:p-10">
              <GraduationCap size={34} className="text-gold" />
              <p className="mt-8 text-xs font-semibold uppercase tracking-wider text-white/50">
                Intended audience
              </p>
              <p className="mt-2 text-2xl font-bold">{program.audience}</p>
              <div className="mt-7 border-t border-white/15 pt-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-white/50">
                  Learning format
                </p>
                <p className="mt-2 text-base text-white/90">{program.format}</p>
              </div>
            </div>
          </div>
          <div className="mt-16 grid gap-12 border-t border-slate-200 pt-12 md:grid-cols-3">
            <div>
              <h2 className="text-2xl font-bold text-navy">
                Programme details
              </h2>
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="font-semibold text-navy">Exam / focus</dt>
                  <dd className="mt-1 text-slate-600">{program.exam}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-navy">Target classes</dt>
                  <dd className="mt-1 text-slate-600">
                    {program.classes.join(", ")}
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-navy">Learning medium</dt>
                  <dd className="mt-1 text-slate-600">
                    {program.medium.join(", ")}
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-navy">Coverage</dt>
                  <dd className="mt-1 text-slate-600">
                    {program.locations.join(", ")}
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-navy">
                    Syllabus / content
                  </dt>
                  <dd className="mt-1 text-slate-600">{program.syllabus}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-navy">
                    Application status
                  </dt>
                  <dd className="mt-1 text-slate-600">
                    {program.applicationWindow} · {program.availableSeats}
                  </dd>
                </div>
              </dl>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-navy">
                Who may be eligible?
              </h2>
              <ul className="mt-6 space-y-4">
                {program.eligibility.map((item) => (
                  <li
                    key={item}
                    className="flex gap-3 text-sm leading-7 text-slate-600"
                  >
                    <CheckCircle2
                      size={18}
                      className="mt-1 shrink-0 text-teal"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-navy">
                Support included
              </h2>
              <ul className="mt-6 space-y-4">
                {program.support.map((item) => (
                  <li
                    key={item}
                    className="flex gap-3 text-sm leading-7 text-slate-600"
                  >
                    <BookOpenCheck
                      size={18}
                      className="mt-1 shrink-0 text-teal"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <p className="mt-8 rounded-xl bg-light-teal/60 p-5 text-sm leading-7 text-slate-600">
            All support offered by ScaleZen Foundation is zero-fee. No Aadhaar
            number or bank details are required during application.
          </p>
        </div>
      </section>
      <InquiryForm
        type={`Programme enquiry: ${program.title}`}
        title="Have a question about this programme?"
        description="Send an enquiry to learn more about eligibility or support for this programme."
        topics={[
          "Programme information",
          "Eligibility question",
          "Application process",
          "Other",
        ]}
      />
    </>
  );
};
export default ProgramDetailPage;
