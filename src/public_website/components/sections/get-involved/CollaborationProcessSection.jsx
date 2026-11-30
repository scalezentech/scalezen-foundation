import { useEffect, useRef, useState } from "react";
import {
  Check,
  ClipboardCheck,
  Handshake,
  Info,
  MessageCircle,
  Sprout,
} from "lucide-react";

const steps = [
  {
    icon: MessageCircle,
    title: "Start a Conversation",
    description:
      "Contact the Foundation and share your interests, experience, or ideas for supporting educational initiatives.",
    detail: "Tell us how you would like to contribute.",
  },
  {
    icon: ClipboardCheck,
    title: "Explore Opportunities",
    description:
      "We discuss your capabilities, interests, and the Foundation's current priorities to identify suitable opportunities.",
    detail: "Find an opportunity that fits.",
  },
  {
    icon: Handshake,
    title: "Plan the Collaboration",
    description:
      "Agree on the proposed responsibilities, activities, and expectations before moving forward.",
    detail: "Establish clear roles and expectations.",
  },
  {
    icon: Sprout,
    title: "Contribute and Grow",
    description:
      "Participate in agreed activities and work together towards more accessible educational opportunities.",
    detail: "Create meaningful educational value.",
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
          timer = setTimeout(() => setSettled(true), 1300);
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

const CollaborationProcessSection = () => {
  const [headingRef, headingShown] = useReveal();
  const [stepsRef, stepsShown, stepsSettled] = useReveal();
  const [noteRef, noteShown] = useReveal();

  return (
    <section
      id="collaboration-process"
      aria-labelledby="collaboration-process-heading"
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
              <Handshake size={16} aria-hidden="true" />
              Our Collaboration Process
            </span>

            <h2
              id="collaboration-process-heading"
              className="max-w-2xl text-3xl font-bold leading-[1.1] tracking-tight text-navy sm:text-4xl lg:text-[44px]"
            >
              Turning Shared Intentions
              <span className="block text-teal">Into Meaningful Action.</span>
            </h2>
          </div>

          <p className="max-w-xl text-base leading-8 text-slate-600 lg:justify-self-end lg:pb-1">
            We believe effective collaboration starts with clear communication.
            Our approach is designed to help potential partners and volunteers
            understand the process before getting involved.
          </p>
        </div>

        {/* Process steps */}
        <ol ref={stepsRef} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(({ icon: Icon, title, description, detail }, index) => {
            const isLast = index === steps.length - 1;

            return (
              <li
                key={title}
                style={{
                  transitionDelay:
                    stepsShown && !stepsSettled ? `${index * 100}ms` : "0ms",
                }}
                className={`group relative flex h-full flex-col rounded-[28px] border border-slate-200/80 bg-white p-6 transition-all duration-500 hover:border-teal/30 hover:shadow-lg hover:shadow-teal/10 motion-reduce:transition-none sm:p-7 ${
                  stepsShown
                    ? "translate-y-0 opacity-100"
                    : "translate-y-6 opacity-0"
                }`}
              >
                {/* Dashed line that leads on to the next step (4-column layout only) */}
                {!isLast && (
                  <span
                    aria-hidden="true"
                    className="absolute -right-6 left-[6.25rem] top-[3.5rem] hidden border-t-2 border-dashed border-teal/25 lg:block"
                  />
                )}

                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-teal text-white transition-colors duration-300 group-hover:bg-gold group-hover:text-navy">
                  <Icon size={26} strokeWidth={1.8} aria-hidden="true" />
                </span>

                <p className="mt-6 text-sm font-semibold text-teal">
                  Step {index + 1}
                </p>

                <h3 className="mt-1 text-xl font-bold leading-snug text-navy">
                  {title}
                </h3>

                <p className="mt-3 flex-1 text-[15px] leading-7 text-slate-600">
                  {description}
                </p>

                <p className="mt-6 flex items-start gap-2.5 border-t border-slate-100 pt-4 text-sm font-medium leading-6 text-slate-600">
                  <Check
                    size={17}
                    strokeWidth={2}
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-teal"
                  />
                  {detail}
                </p>
              </li>
            );
          })}
        </ol>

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
              Every Collaboration Begins With Understanding
            </h3>

            <p className="mt-1 max-w-4xl text-[15px] leading-7 text-slate-600">
              Collaboration opportunities depend on the Foundation's current
              priorities, available resources, and mutual agreement. Submitting
              an enquiry does not automatically establish a partnership or
              guarantee participation.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CollaborationProcessSection;
