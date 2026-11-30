import { useEffect, useRef, useState } from "react";
import {
  Check,
  FileCheck2,
  Info,
  LockKeyhole,
  Scale,
  ShieldCheck,
} from "lucide-react";

const commitments = [
  {
    icon: ShieldCheck,
    title: "Responsible Use of Resources",
    description:
      "We aim to use available resources responsibly and direct them towards approved educational initiatives and their intended objectives.",
    points: [
      "Purpose-driven program planning",
      "Responsible resource allocation",
      "Focus on educational objectives",
    ],
  },
  {
    icon: LockKeyhole,
    title: "Student Data Privacy",
    description:
      "We recognize the importance of protecting student and guardian information throughout the application and support process.",
    points: [
      "Collect only relevant information",
      "Handle applicant details responsibly",
      "Protect sensitive supporting documents",
    ],
  },
  {
    icon: Scale,
    title: "Fair and Transparent Selection",
    description:
      "Applications are intended to be reviewed against defined program criteria, eligibility requirements, and available capacity.",
    points: [
      "Clearly communicated eligibility criteria",
      "Consistent application review",
      "No guaranteed selection claims",
    ],
  },
  {
    icon: FileCheck2,
    title: "Honest Impact Reporting",
    description:
      "We aim to communicate our progress accurately and share outcomes only when supported by reliable and verified information.",
    points: [
      "Accurate program records",
      "Verified impact information",
      "Responsible public communication",
    ],
  },
];

/*
  Reveals a block once, the first time it scrolls into view.
  `settled` turns true after the entrance has finished, so the staggered entrance
  delay can be removed and hover effects react instantly.
*/
const useReveal = () => {
  const ref = useRef(null);
  const [shown, setShown] = useState(
    () =>
      typeof window !== "undefined" &&
      (!("IntersectionObserver" in window) ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches),
  );
  const [settled, setSettled] = useState(shown);

  useEffect(() => {
    if (
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const element = ref.current;
    if (!element) return;

    let timer;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          timer = setTimeout(() => setSettled(true), 1200);
          observer.disconnect();
        }
      },
      { threshold: 0.12 },
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
      clearTimeout(timer);
    };
  }, []);

  return [ref, shown, settled];
};

const revealClass = (shown) =>
  `transition-all duration-700 ease-out motion-reduce:transition-none ${
    shown ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
  }`;

const ImpactTransparencySection = () => {
  const [headingRef, headingShown] = useReveal();
  const [gridRef, gridShown, gridSettled] = useReveal();
  const [noteRef, noteShown] = useReveal();

  return (
    <section
      id="impact-transparency"
      aria-labelledby="impact-transparency-heading"
      className="bg-off-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1320px] px-6 sm:px-8">
        {/* Section heading */}
        <div
          ref={headingRef}
          className={`mb-14 grid gap-6 lg:grid-cols-[1fr_0.8fr] lg:items-end lg:gap-12 ${revealClass(headingShown)}`}
        >
          <div>
            <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-teal/[0.07] px-4 py-2 text-sm font-semibold text-teal">
              <ShieldCheck size={16} aria-hidden="true" />
              Trust & Accountability
            </span>

            <h2
              id="impact-transparency-heading"
              className="max-w-2xl text-3xl font-bold leading-[1.1] tracking-tight text-navy sm:text-4xl lg:text-[44px]"
            >
              Building Trust Through
              <span className="block text-teal">Responsible Action.</span>
            </h2>
          </div>

          <p className="max-w-xl text-base leading-8 text-slate-600 lg:justify-self-end lg:pb-1">
            Creating meaningful educational opportunities also means being
            accountable to students, families, communities, and partners.
            Responsibility and transparency guide our approach.
          </p>
        </div>

        {/* Commitment cards */}
        <ul ref={gridRef} className="grid gap-6 sm:grid-cols-2">
          {commitments.map(
            ({ icon: Icon, title, description, points }, index) => (
              <li
                key={title}
                style={{
                  transitionDelay:
                    gridShown && !gridSettled ? `${index * 100}ms` : "0ms",
                }}
                className={`group flex h-full flex-col rounded-[28px] border border-slate-200/80 bg-white p-6 transition-all duration-500 hover:border-teal/30 hover:shadow-lg hover:shadow-teal/10 motion-reduce:transition-none sm:p-8 ${
                  gridShown
                    ? "translate-y-0 opacity-100"
                    : "translate-y-6 opacity-0"
                }`}
              >
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-teal text-white transition-colors duration-300 group-hover:bg-gold group-hover:text-navy">
                  <Icon size={26} strokeWidth={1.8} aria-hidden="true" />
                </span>

                <h3 className="mt-6 text-xl font-bold leading-snug text-navy sm:text-2xl">
                  {title}
                </h3>

                <p className="mt-3 flex-1 text-[15px] leading-7 text-slate-600">
                  {description}
                </p>

                <div className="mt-7 border-t border-slate-200 pt-5">
                  <p className="mb-3 text-sm font-semibold text-navy">
                    Our commitment
                  </p>

                  <ul className="space-y-2.5">
                    {points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm leading-6 text-slate-600"
                      >
                        <Check
                          size={17}
                          strokeWidth={2}
                          aria-hidden="true"
                          className="mt-0.5 shrink-0 text-teal"
                        />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ),
          )}
        </ul>

        {/* Bottom note */}
        <div
          ref={noteRef}
          className={`mt-10 flex items-start gap-4 rounded-[28px] border border-slate-200/80 bg-light-teal/60 p-6 sm:p-8 ${revealClass(noteShown)}`}
        >
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gold text-navy">
            <Info size={22} aria-hidden="true" />
          </span>

          <div>
            <h3 className="text-lg font-bold text-navy">
              Accountability Is Part of Our Mission
            </h3>

            <p className="mt-1 max-w-4xl text-[15px] leading-7 text-slate-600">
              We aim to build lasting trust through clear communication,
              responsible program management, appropriate data protection, and
              honest reporting of our work and outcomes.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ImpactTransparencySection;
