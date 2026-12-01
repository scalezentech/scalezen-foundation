import InquiryForm from "../components/portal/InquiryForm";

import { useEffect } from "react";

import PartnerCTASection from "../components/sections/partner/PartnerCTASection";
import PartnerFAQSection from "../components/sections/partner/PartnerFAQSection";
import PartnerHero from "../components/sections/partner/PartnerHero";
import PartnershipOpportunitiesSection from "../components/sections/partner/PartnershipOpportunitiesSection";
import PartnershipProcessSection from "../components/sections/partner/PartnershipProcessSection";
import PartnerTypesSection from "../components/sections/partner/PartnerTypesSection";
import WhyPartnerWithUsSection from "../components/sections/partner/WhyPartnerWithUsSection";

const PartnerPage = () => {
  useEffect(() => {
    const previousTitle = document.title;

    const metaDescription = document.querySelector('meta[name="description"]');

    const previousDescription = metaDescription?.content;

    document.title =
      "Partner With Us | ScaleZen Foundation - Educational Partnerships";

    let descriptionTag = metaDescription;

    if (!descriptionTag) {
      descriptionTag = document.createElement("meta");
      descriptionTag.name = "description";
      document.head.appendChild(descriptionTag);
    }

    descriptionTag.content =
      "Partner with ScaleZen Foundation through school partnerships, NGO collaborations, institutional support and corporate engagement to help expand access to educational opportunities.";

    return () => {
      document.title = previousTitle;

      if (previousDescription !== undefined) {
        descriptionTag.content = previousDescription;
      } else {
        descriptionTag.remove();
      }
    };
  }, []);

  return (
    <>
      <PartnerHero />
      <PartnerTypesSection />
      <PartnershipOpportunitiesSection />
      <PartnershipProcessSection />
      <WhyPartnerWithUsSection />
      <PartnerFAQSection />
      <PartnerCTASection />
      <InquiryForm
        type="Partnership enquiry"
        title="Start a partnership conversation."
        description="Tell us about your organisation and the kind of collaboration you would like to explore. Submitting this form will redirect you to WhatsApp with your details."
        redirectToWhatsApp
        topics={[
          "School partnership",
          "NGO collaboration",
          "Institutional partnership",
          "Technology or learning partner",
          "Other",
        ]}
      />
    </>
  );
};

export default PartnerPage;
