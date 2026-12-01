import InquiryForm from "../components/portal/InquiryForm";

import { useEffect } from "react";

import CSRHero from "../components/sections/csr/CSRHero";
import CSROpportunitiesSection from "../components/sections/csr/CSROpportunitiesSection";
import CSRProgrammeSection from "../components/sections/csr/CSRProgrammeSection";
import CSRSupportModelsSection from "../components/sections/csr/CSRSupportModelsSection";
import CSRTransparencySection from "../components/sections/csr/CSRTransparencySection";
import CSRFAQSection from "../components/sections/csr/CSRFAQSection";

const CSRPartnershipsPage = () => {
  useEffect(() => {
    const previousTitle = document.title;
    const description = document.querySelector('meta[name="description"]');
    const previousDescription = description?.getAttribute("content");

    document.title =
      "CSR Partnerships | ScaleZen Foundation - Corporate Collaboration";

    if (description) {
      description.setAttribute(
        "content",
        "Explore potential CSR partnerships with ScaleZen Foundation through educational programme support, digital learning initiatives, student development, school outreach and responsible institutional collaboration.",
      );
    }

    return () => {
      document.title = previousTitle;

      if (description && previousDescription !== null) {
        description.setAttribute("content", previousDescription);
      }
    };
  }, []);

  return (
    <>
      <CSRHero />
      <CSROpportunitiesSection />
      <CSRProgrammeSection />
      <CSRSupportModelsSection />
      <CSRTransparencySection />
      <CSRFAQSection />
      <InquiryForm
        id="csr-enquiry"
        type="CSR partnership enquiry"
        title="Discuss a potential CSR collaboration."
        description="Share a high-level overview of your organisation and area of interest. Submitting this form will redirect you to WhatsApp with your details."
        redirectToWhatsApp
        topics={[
          "Education access",
          "Digital learning",
          "Scholarship preparation",
          "Community education",
          "Other",
        ]}
      />
    </>
  );
};

export default CSRPartnershipsPage;
