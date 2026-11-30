import { useEffect } from "react";
const TermsPage = () => {
  useEffect(() => {
    document.title = "Terms & Conditions | ScaleZen Foundation";
  }, []);
  return (
    <section className="bg-off-white px-4 py-16 sm:px-6 lg:px-8">
      <article className="mx-auto max-w-3xl rounded-3xl border border-slate-200 bg-white p-7 sm:p-12">
        <p className="text-sm font-semibold uppercase tracking-wider text-teal">
          Website information
        </p>
        <h1 className="mt-3 text-3xl font-bold text-navy">
          Terms & Conditions
        </h1>
        <p className="mt-4 text-sm leading-7 text-slate-600">
          These terms are provisional website-prototype guidance and must be
          reviewed and replaced with the Foundation's approved legal terms
          before public launch.
        </p>
        <div className="mt-8 space-y-7 text-sm leading-7 text-slate-600">
          <section>
            <h2 className="text-lg font-bold text-navy">
              Prototype functionality
            </h2>
            <p>
              Application tracking, applications and enquiry submissions are
              demonstration features. They store sample data in the visitor's
              browser only. They do not create an official application, promise
              a place in a programme or send a message to the Foundation.
            </p>
          </section>
          <section>
            <h2 className="text-lg font-bold text-navy">
              Programme information
            </h2>
            <p>
              Programme descriptions, eligibility examples, learning resources
              and status records shown in this prototype are illustrative.
              Actual programme availability, criteria, schedules and support
              will be announced only after formal approval.
            </p>
          </section>
          <section>
            <h2 className="text-lg font-bold text-navy">Acceptable use</h2>
            <p>
              Visitors should provide accurate information when testing forms
              and should not submit sensitive personal data. Do not attempt to
              access, alter or interfere with another visitor's browser data.
            </p>
          </section>
          <section>
            <h2 className="text-lg font-bold text-navy">Production terms</h2>
            <p>
              Final terms, governing law, organisation details, liability
              provisions and complaint process must be reviewed by the
              Foundation before production launch.
            </p>
          </section>
        </div>
      </article>
    </section>
  );
};
export default TermsPage;
