import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Building2,
  Check,
  GraduationCap,
  HeartHandshake,
  Users,
} from "lucide-react";

const involvementOptions = [
  {
    icon: GraduationCap,
    title: "Become a School Partner",
    description:
      "Help students discover educational opportunities by connecting your school with ScaleZen Foundation initiatives.",
    points: [
      "Share information about available programs",
      "Help eligible students understand application processes",
      "Coordinate educational outreach activities",
    ],
    linkText: "Partner With Us",
  },
  {
    icon: HeartHandshake,
    title: "Volunteer With Us",
    description:
      "Contribute your time, knowledge, and skills to support educational activities and help students move forward.",
    points: [
      "Support learning and awareness activities",
      "Contribute skills and professional experience",
      "Participate in community outreach",
    ],
    linkText: "Explore Volunteering",
  },
  {
    icon: Building2,
    title: "Institutional Partnerships",
    description:
      "Collaborate with the Foundation to explore meaningful opportunities that support accessible and inclusive education.",
    points: [
      "Explore educational collaborations",
      "Support approved Foundation initiatives",
      "Build long-term community partnerships",
    ],
    linkText: "Discuss a Partnership",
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

const WaysToGetInvolvedSection = () => {
  const [headingRef, headingShown] = useReveal();
  const [gridRef, gridShown, gridSettled] = useReveal();
  const [noteRef, noteShown] = useReveal();

  return (
    <section
      id="ways-to-contribute"
      aria-labelledby="ways-to-contribute-heading"
      className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1320px] px-6 sm:px-8">
        {/* Section heading */}
        <div
          ref={headingRef}
          className={`mb-14 grid gap-6 lg:grid-cols-[1fr_0.8fr] lg:items-end lg:gap-12 ${revealClass(headingShown)}`}
        >
          <div>
            <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-teal/[0.07] px-4 py-2 text-sm font-semibold text-teal">
              <HeartHandshake size={16} aria-hidden="true" />
              Get Involved
            </span>

            <h2
              id="ways-to-contribute-heading"
              className="max-w-2xl text-3xl font-bold leading-[1.1] tracking-tight text-navy sm:text-4xl lg:text-[44px]"
            >
              Your Support Can Make
              <span className="block text-teal">A Meaningful Difference.</span>
            </h2>
          </div>

          <p className="max-w-xl text-base leading-8 text-slate-600 lg:justify-self-end lg:pb-1">
            There are different ways to contribute to our educational mission.
            Choose how you would like to connect with the Foundation and support
            its work.
          </p>
        </div>

        {/* Involvement cards: the whole card is clickable */}
        <ul ref={gridRef} className="grid gap-6 lg:grid-cols-3">
          {involvementOptions.map(
            ({ icon: Icon, title, description, points, linkText }, index) => (
              <li
                key={title}
                style={{
                  transitionDelay:
                    gridShown && !gridSettled ? `${index * 100}ms` : "0ms",
                }}
                className={`group relative flex h-full flex-col rounded-[28px] border border-slate-200/80 bg-off-white p-6 transition-all duration-500 hover:-translate-y-1.5 hover:border-teal/30 hover:bg-white hover:shadow-xl hover:shadow-teal/10 has-[:focus-visible]:border-teal has-[:focus-visible]:bg-white has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-teal/40 motion-reduce:transition-none sm:p-7 ${
                  gridShown
                    ? "translate-y-0 opacity-100"
                    : "translate-y-6 opacity-0"
                }`}
              >
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-teal text-white transition-colors duration-300 group-hover:bg-gold group-hover:text-navy">
                  <Icon size={26} strokeWidth={1.8} aria-hidden="true" />
                </span>

                <h3 className="mt-6 text-xl font-bold leading-snug text-navy transition-colors duration-300 group-hover:text-teal sm:text-2xl">
                  {title}
                </h3>

                <p className="mt-3 flex-1 text-[15px] leading-7 text-slate-600">
                  {description}
                </p>

                <div className="mt-7 border-t border-slate-200 pt-5">
                  <p className="mb-3 text-sm font-semibold text-navy">
                    How you can contribute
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

                {/* Stretched link: the ::after covers the whole card (the <li> is relative) */}
                <Link
                  to="/contact"
                  className="mt-7 inline-flex w-fit items-center gap-2 text-[15px] font-bold text-teal transition-all duration-300 after:absolute after:inset-0 after:rounded-[28px] after:content-[''] group-hover:gap-3 group-hover:text-navy focus-visible:outline-none"
                >
                  {linkText}
                  <ArrowRight size={17} aria-hidden="true" />
                </Link>
              </li>
            ),
          )}
        </ul>

        {/* Supporting note */}
        <div
          ref={noteRef}
          className={`mt-10 flex items-start gap-4 rounded-[28px] border border-slate-200/80 bg-light-teal/60 p-6 sm:items-center sm:p-8 ${revealClass(noteShown)}`}
        >
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gold text-navy">
            <Users size={22} aria-hidden="true" />
          </span>

          <div>
            <h3 className="text-lg font-bold text-navy">
              Every Contribution Starts With a Conversation
            </h3>

            <p className="mt-1 max-w-4xl text-[15px] leading-7 text-slate-600">
              Share your interest with us. Our team can discuss suitable
              opportunities based on your experience, capabilities, and the
              Foundation's current needs.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WaysToGetInvolvedSection;
