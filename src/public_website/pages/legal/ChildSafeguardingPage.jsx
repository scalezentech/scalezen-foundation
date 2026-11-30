import { useEffect } from "react";
const ChildSafeguardingPage = () => {
  useEffect(() => {
    document.title = "Child Safeguarding | ScaleZen Foundation";
  }, []);
  return (
    <section className="bg-off-white px-4 py-16 sm:px-6 lg:px-8">
      <article className="mx-auto max-w-3xl rounded-3xl border border-slate-200 bg-white p-7 sm:p-12">
        <p className="text-sm font-semibold uppercase tracking-wider text-teal">
          Student safety
        </p>
        <h1 className="mt-3 text-3xl font-bold text-navy">
          Child safeguarding principles
        </h1>
        <p className="mt-4 text-sm leading-7 text-slate-600">
          This page sets out proposed principles for the public website. It is
          not a final safeguarding policy. The Foundation must approve a
          detailed policy, reporting contacts and operating procedures before
          programmes involving children begin.
        </p>
        <div className="mt-8 space-y-6 text-sm leading-7 text-slate-600">
          <section>
            <h2 className="text-lg font-bold text-navy">
              Guardian involvement
            </h2>
            <p>
              Applications for minors should use a guardian-led process,
              appropriate consent and verified contact details. The prototype
              demonstrates a local OTP flow only; it does not send SMS messages
              or verify identity.
            </p>
          </section>
          <section>
            <h2 className="text-lg font-bold text-navy">Privacy and dignity</h2>
            <p>
              Do not publicly display student names, phone numbers, financial
              information, documents or individual scores without appropriate
              authorisation. Obtain separate consent for photographs and
              testimonials.
            </p>
          </section>
          <section>
            <h2 className="text-lg font-bold text-navy">Safe participation</h2>
            <p>
              Volunteer and mentor participation must be subject to suitable
              screening, safeguarding expectations, supervision and clear
              communication boundaries. The volunteer form is an expression of
              interest, not an approval.
            </p>
          </section>
          <section>
            <h2 className="text-lg font-bold text-navy">Raise a concern</h2>
            <p>
              Use the Grievance page to preview the reporting flow. Before
              launch, publish an authorised safeguarding contact and a
              confidential escalation process.
            </p>
          </section>
        </div>
      </article>
    </section>
  );
};
export default ChildSafeguardingPage;
