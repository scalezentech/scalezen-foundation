import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Scale } from "lucide-react";
import StructuredEnquiryForm from "../components/portal/StructuredEnquiryForm";
const ApplicationAppealPage = () => {
  useEffect(() => {
    document.title = "Application Review Request | ScaleZen Foundation";
  }, []);
  const fields = [
    {
      name: "applicationId",
      label: "Application reference number",
      required: true,
    },
    {
      name: "phone",
      label: "Registered mobile number",
      required: true,
      numeric: true,
      inputMode: "numeric",
      maxLength: 10,
    },
    {
      name: "requestType",
      label: "Request type",
      required: true,
      options: [
        "Request status clarification",
        "Submit additional information",
        "Request correction to submitted details",
        "Appeal a decision",
        "Other",
      ],
    },
    {
      name: "reason",
      label: "Explain your request",
      required: true,
      multiline: true,
      full: true,
    },
  ];
  return (
    <>
      <section className="bg-navy px-4 py-10 text-white sm:px-6">
        <div className="mx-auto max-w-6xl">
          <Link
            to="/track-application"
            className="inline-flex items-center gap-2 text-sm font-semibold text-white/70 hover:text-white"
          >
            <ArrowLeft size={16} /> Track application
          </Link>
          <div className="mt-8 flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-gold">
              <Scale size={28} />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-gold">
                Applicant support
              </p>
              <h1 className="mt-1 text-3xl font-bold">
                Request a review or correction.
              </h1>
            </div>
          </div>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-white/70">
            A future live application system should provide a clear route to
            correct information, submit additional details and appeal a
            decision. This page demonstrates that request flow locally.
          </p>
        </div>
      </section>
      <StructuredEnquiryForm
        type="Application appeal or correction request"
        title="Application review request"
        description="Enter the application reference and registered mobile number. This form creates a local demo enquiry only; it does not change an application or reach an authorised reviewer."
        fields={fields}
        consentText="I confirm that I am the applicant or parent / guardian and understand this request is demonstration data only."
      />
    </>
  );
};
export default ApplicationAppealPage;
