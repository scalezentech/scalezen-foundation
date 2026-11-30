import { useEffect, useRef, useState } from "react";
import {
  Check,
  GraduationCap,
  Info,
  MapPinned,
  School,
  Users,
} from "lucide-react";

const impactAreas = [
  {
    icon: GraduationCap,
    title: "Students",
    subtitle: "Building Educational Opportunities",
    description:
      "Helping students from financially disadvantaged backgrounds access learning resources, competitive exam preparation, and educational guidance.",
    outcomes: [
      "Improved access to learning resources",
      "More opportunities for exam preparation",
      "Greater awareness of educational pathways",
    ],
  },
  {
    icon: Users,
    title: "Families & Parents",
    subtitle: "Reducing Educational Barriers",
    description:
      "Supporting families by helping them discover available educational initiatives and understand opportunities that may support their children's learning.",
    outcomes: [
      "Awareness of available support initiatives",
      "Better understanding of learning opportunities",
      "Guidance through application processes",
    ],
  },
  {
    icon: School,
    title: "Schools & Educators",
    subtitle: "Strengthening Learning Communities",
    description:
      "Encouraging collaboration with schools and educators to help students discover relevant opportunities and access educational support.",
    outcomes: [
      "School-level awareness and outreach",
      "Collaboration with educators",
      "Access to relevant learning initiatives",
    ],
  },
  {
    icon: MapPinned,
    title: "Underserved Communities",
    subtitle: "Expanding Access Beyond Boundaries",
    description:
      "Working towards reaching students in rural and underserved communities where access to quality learning resources may be limited.",
    outcomes: [
      "Inclusive educational outreach",
      "Greater awareness of digital learning",
      "Community-based support opportunities",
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

const ImpactAreasSection = () => {
  const [headingRef, headingShown] = useReveal();
  const [gridRef, gridShown, gridSettled] = useReveal();
  const [noteRef, noteShown] = useReveal();

  return (
    <section
      id="impact-areas"
      aria-labelledby="impact-areas-heading"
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
              <MapPinned size={16} aria-hidden="true" />
              Areas of Impact
            </span>

            <h2
              id="impact-areas-heading"
              className="max-w-2xl text-3xl font-bold leading-[1.1] tracking-tight text-navy sm:text-4xl lg:text-[44px]"
            >
              Creating Opportunities
              <span className="block text-teal">Where They Matter Most.</span>
            </h2>
          </div>

          <p className="max-w-xl text-base leading-8 text-slate-600 lg:justify-self-end lg:pb-1">
            Our initiatives are designed to support more than individual
            learners. We aim to create positive educational opportunities for
            families, schools, and communities.
          </p>
        </div>

        {/* Impact area cards */}
        <ul ref={gridRef} className="grid gap-6 sm:grid-cols-2">
          {impactAreas.map(
            ({ icon: Icon, title, subtitle, description, outcomes }, index) => (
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

                <p className="mt-2 text-[15px] font-semibold text-teal">
                  {subtitle}
                </p>

                <p className="mt-4 flex-1 text-[15px] leading-7 text-slate-600">
                  {description}
                </p>

                <div className="mt-7 border-t border-slate-200 pt-5">
                  <p className="mb-3 text-sm font-semibold text-navy">
                    Intended outcomes
                  </p>

                  <ul className="space-y-2.5">
                    {outcomes.map((outcome) => (
                      <li
                        key={outcome}
                        className="flex items-start gap-2.5 text-sm leading-6 text-slate-600"
                      >
                        <Check
                          size={17}
                          strokeWidth={2}
                          aria-hidden="true"
                          className="mt-0.5 shrink-0 text-teal"
                        />
                        {outcome}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ),
          )}
        </ul>

        {/* Impact note */}
        <div
          ref={noteRef}
          className={`mt-10 flex items-start gap-4 rounded-[28px] border border-slate-200/80 bg-light-teal/60 p-6 sm:p-8 ${revealClass(noteShown)}`}
        >
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gold text-navy">
            <Info size={22} aria-hidden="true" />
          </span>

          <div>
            <h3 className="text-lg font-bold text-navy">
              Building Impact Through Inclusion
            </h3>

            <p className="mt-1 max-w-4xl text-[15px] leading-7 text-slate-600">
              These are the communities and outcomes our Foundation aims to
              support. The reach and measurable results of each initiative will
              depend on implementation, partnerships, participation, and
              available resources.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ImpactAreasSection;
