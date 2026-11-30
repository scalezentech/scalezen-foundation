import { useEffect } from "react";
const AccessibilityPage = () => {
  useEffect(() => {
    document.title = "Accessibility | ScaleZen Foundation";
  }, []);
  return (
    <section className="bg-off-white px-4 py-16 sm:px-6 lg:px-8">
      <article className="mx-auto max-w-3xl rounded-3xl border border-slate-200 bg-white p-7 sm:p-12">
        <p className="text-sm font-semibold uppercase tracking-wider text-teal">
          Inclusive access
        </p>
        <h1 className="mt-3 text-3xl font-bold text-navy">
          Accessibility statement
        </h1>
        <p className="mt-4 text-sm leading-7 text-slate-600">
          This is a prototype statement for the Phase 1 website. A formal
          accessibility audit and an approved support contact are required
          before production publication.
        </p>
        <div className="mt-8 space-y-6 text-sm leading-7 text-slate-600">
          <section>
            <h2 className="text-lg font-bold text-navy">Design intent</h2>
            <p>
              The website is being developed with responsive layouts, readable
              text, clear contrast, keyboard focus indicators, descriptive
              labels and reduced-motion preferences in mind.
            </p>
          </section>
          <section>
            <h2 className="text-lg font-bold text-navy">Ongoing work</h2>
            <p>
              Production readiness should include keyboard-only testing,
              screen-reader testing, colour contrast verification, form error
              announcements, image alternatives, accessible Marathi and other
              language typography, and testing on low-bandwidth mobile
              connections.
            </p>
          </section>
          <section>
            <h2 className="text-lg font-bold text-navy">
              Report an accessibility barrier
            </h2>
            <p>
              Use the Contact page to preview the feedback flow. The live
              website should publish a verified accessibility contact and
              response process.
            </p>
          </section>
        </div>
      </article>
    </section>
  );
};
export default AccessibilityPage;
