import InquiryForm from "../components/portal/InquiryForm";
import { Link } from "react-router-dom";
import { ArrowRight, School, UserRoundPlus } from "lucide-react";

import { useEffect } from "react";

import CollaborationProcessSection from "../components/sections/get-involved/CollaborationProcessSection";
import GetInvolvedCTASection from "../components/sections/get-involved/GetInvolvedCTASection";
import GetInvolvedFAQSection from "../components/sections/get-involved/GetInvolvedFAQSection";
import GetInvolvedHero from "../components/sections/get-involved/GetInvolvedHero";
import WaysToGetInvolvedSection from "../components/sections/get-involved/WaysToGetInvolvedSection";
import WhyCollaborateSection from "../components/sections/get-involved/WhyCollaborateSection";

const GetInvolvedPage = () => {
  useEffect(() => {
    const previousTitle = document.title;

    const description =
      "Discover ways to support ScaleZen Foundation through school partnerships, volunteering, and institutional collaboration to help expand access to educational opportunities.";

    document.title =
      "Get Involved | ScaleZen Foundation - Support Educational Opportunities";

    let metaDescription = document.querySelector('meta[name="description"]');

    const createdMeta = !metaDescription;

    if (!metaDescription) {
      metaDescription = document.createElement("meta");
      metaDescription.setAttribute("name", "description");
      document.head.appendChild(metaDescription);
    }

    const previousDescription = metaDescription.getAttribute("content");

    metaDescription.setAttribute("content", description);

    return () => {
      document.title = previousTitle;

      if (createdMeta) {
        metaDescription.remove();
      } else if (previousDescription !== null) {
        metaDescription.setAttribute("content", previousDescription);
      }
    };
  }, []);

  return (
    <>
      <GetInvolvedHero />
      <section className="bg-off-white px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-6xl gap-5 md:grid-cols-2">
          <Link
            to="/school-nomination"
            className="group rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:border-teal/40 hover:shadow-lg"
          >
            <School className="text-teal" size={28} />
            <h2 className="mt-4 text-xl font-bold text-navy">
              School student nomination
            </h2>
            <p className="mt-2 text-sm leading-7 text-slate-600">
              Schools can register interest in nominating learners for future
              approved initiatives. No student personal details are collected in
              the demo.
            </p>
            <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-teal">
              School nomination form <ArrowRight size={16} />
            </span>
          </Link>
          <Link
            to="/volunteer-registration"
            className="group rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:border-teal/40 hover:shadow-lg"
          >
            <UserRoundPlus className="text-teal" size={28} />
            <h2 className="mt-4 text-xl font-bold text-navy">
              Volunteer registration
            </h2>
            <p className="mt-2 text-sm leading-7 text-slate-600">
              Share your skills and availability for potential mentoring,
              teaching, content and community support roles.
            </p>
            <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-teal">
              Volunteer interest form <ArrowRight size={16} />
            </span>
          </Link>
        </div>
      </section>
      <WaysToGetInvolvedSection />
      <CollaborationProcessSection />
      <WhyCollaborateSection />
      <GetInvolvedFAQSection />
      <GetInvolvedCTASection />
      <InquiryForm
        type="Volunteer and participation enquiry"
        title="Tell us how you would like to contribute."
        description="Share your interests and availability. This frontend demo records the enquiry locally and does not send it to the Foundation."
        topics={[
          "Volunteer",
          "Mentor or educator",
          "Community outreach",
          "School collaboration",
          "Other",
        ]}
      />
    </>
  );
};

export default GetInvolvedPage;
