import { useEffect, useRef, useState } from "react";
import {
  BookOpen,
  Check,
  Compass,
  GraduationCap,
  Handshake,
  Info,
} from "lucide-react";

const approaches = [
  {
    icon: BookOpen,
    title: "Accessible Learning",
    description:
      "We aim to reduce educational barriers by helping students access relevant learning resources and educational opportunities, regardless of their financial circumstances.",
    points: [
      "Access to learning resources",
      "Affordable educational opportunities",
      "Inclusive digital learning support",
    ],
  },
  {
    icon: GraduationCap,
    title: "Student Development",
    description:
      "We focus on supporting students beyond classroom learning through examination preparation, assessments, guidance, and opportunities to build confidence.",
    points: [
      "Competitive exam preparation",
      "Practice and assessment opportunities",
      "Educational guidance and mentorship",
    ],
  },
  {
    icon: Handshake,
    title: "Community Partnerships",
    description:
      "We believe lasting educational change requires collaboration with schools, educators, volunteers, and institutions that share our commitment.",
    points: [
      "School and educator collaboration",
      "Community outreach and awareness",
      "Responsible institutional partnerships",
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

const ImpactApproachSection = () => {
  const [headingRef, headingShown] = useReveal();
  const [gridRef, gridShown, gridSettled] = useReveal();
  const [noteRef, noteShown] = useReveal();

  return (
    <section
      id="impact-approach"
      aria-labelledby="impact-approach-heading"
      className="bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1320px] px-6 sm:px-8">
        {/* Section heading */}
        <div
          ref={headingRef}
          className={`mb-14 grid gap-6 lg:grid-cols-[1fr_0.8fr] lg:items-end lg:gap-12 ${revealClass(headingShown)}`}
        >
          <div>
            <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-teal/[0.07] px-4 py-2 text-sm font-semibold text-teal">
              <Compass size={16} aria-hidden="true" />
              Our Approach
            </span>

            <h2
              id="impact-approach-heading"
              className="max-w-2xl text-3xl font-bold leading-[1.1] tracking-tight text-navy sm:text-4xl lg:text-[44px]"
            >
              Creating Impact Through
              <span className="block text-teal">Meaningful Action.</span>
            </h2>
          </div>

          <p className="max-w-xl text-base leading-8 text-slate-600 lg:justify-self-end lg:pb-1">
            Educational impact goes beyond providing resources. Our approach
            focuses on creating opportunities, strengthening student
            capabilities, and building partnerships that support inclusive
            learning.
          </p>
        </div>

        {/* Approach cards */}
        <ul ref={gridRef} className="grid gap-6 lg:grid-cols-3">
          {approaches.map(
            ({ icon: Icon, title, description, points }, index) => (
              <li
                key={title}
                style={{
                  transitionDelay:
                    gridShown && !gridSettled ? `${index * 100}ms` : "0ms",
                }}
                className={`group flex h-full flex-col rounded-[28px] border border-slate-200/80 bg-off-white p-6 transition-all duration-500 hover:border-teal/30 hover:bg-white hover:shadow-lg hover:shadow-teal/10 motion-reduce:transition-none sm:p-7 ${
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
                    Our focus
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

        {/* Commitment note */}
        <div
          ref={noteRef}
          className={`mt-10 flex items-start gap-4 rounded-[28px] border border-slate-200/80 bg-light-teal/60 p-6 sm:p-8 ${revealClass(noteShown)}`}
        >
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gold text-navy">
            <Info size={22} aria-hidden="true" />
          </span>

          <p className="text-[15px] leading-7 text-slate-600">
            <span className="font-semibold text-navy">Our commitment:</span> We
            aim to create sustainable educational opportunities through
            responsible initiatives and collaborations. The actual scope of
            support depends on approved programs, available resources, and
            eligibility requirements.
          </p>
        </div>
      </div>
    </section>
  );
};

export default ImpactApproachSection;
