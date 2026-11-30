import { useEffect } from "react";
import InquiryForm from "../components/portal/InquiryForm";
const GrievancePage = () => {
  useEffect(() => {
    document.title = "Grievance & Feedback | ScaleZen Foundation";
  }, []);
  return (
    <>
      <section className="bg-navy px-4 py-16 text-white sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-semibold uppercase tracking-[.16em] text-gold">
            Feedback and concerns
          </p>
          <h1 className="mt-4 text-4xl font-bold sm:text-5xl">
            Grievance & feedback.
          </h1>
          <p className="mt-5 max-w-2xl text-sm leading-7 text-white/70">
            Use this page to preview the grievance submission experience. The
            Foundation's authorised grievance contact and response timelines
            must be published after they are confirmed.
          </p>
        </div>
      </section>
      <InquiryForm
        type="Grievance or feedback"
        title="Share a concern or feedback."
        description="Do not include sensitive personal information or documents in this demo form. Submissions are stored only in this browser and are not delivered to the Foundation."
        topics={[
          "Website issue",
          "Application process concern",
          "Programme information",
          "Safeguarding concern",
          "Privacy request",
          "Other",
        ]}
      />
    </>
  );
};
export default GrievancePage;
