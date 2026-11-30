import { useEffect } from "react";
const PrivacyPage = () => {
  useEffect(() => {
    document.title = "Privacy Policy | ScaleZen Foundation";
  }, []);
  return (
    <section className="bg-off-white px-4 py-16 sm:px-6 lg:px-8">
      <article className="mx-auto max-w-3xl rounded-3xl border border-slate-200 bg-white p-7 sm:p-12">
        <p className="text-sm font-semibold uppercase tracking-wider text-teal">
          Website information
        </p>
        <h1 className="mt-3 text-3xl font-bold text-navy">Privacy Policy</h1>
        <p className="mt-4 text-sm leading-7 text-slate-600">
          This page describes the intended privacy approach for the Phase 1
          public website prototype. It is not a substitute for a legally
          reviewed policy for the registered organisation.
        </p>
        <div className="mt-8 space-y-7 text-sm leading-7 text-slate-600">
          <section>
            <h2 className="text-lg font-bold text-navy">Demo form data</h2>
            <p>
              Application and enquiry forms in this prototype save demonstration
              records in the current browser using local storage. Data is not
              transmitted to a ScaleZen Foundation server and is not available
              to administrators or other visitors.
            </p>
          </section>
          <section>
            <h2 className="text-lg font-bold text-navy">
              Personal information
            </h2>
            <p>
              Do not enter real sensitive personal information, identity
              numbers, bank details, passwords or private documents into this
              demo. The live website must publish a final privacy notice,
              retention schedule, contact channel and lawful processing details
              before collecting real applications.
            </p>
          </section>
          <section>
            <h2 className="text-lg font-bold text-navy">
              Future production implementation
            </h2>
            <p>
              Before Phase 3 deployment, the Foundation must define data access
              controls, security safeguards, retention and deletion procedures,
              consent requirements for minors, and the process for handling
              privacy requests.
            </p>
          </section>
          <section>
            <h2 className="text-lg font-bold text-navy">Questions</h2>
            <p>
              For general website questions, use the Contact page. Do not send
              confidential personal information through the prototype.
            </p>
          </section>
        </div>
      </article>
    </section>
  );
};
export default PrivacyPage;
