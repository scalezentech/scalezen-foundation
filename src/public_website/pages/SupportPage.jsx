import InquiryForm from "../components/portal/InquiryForm";

import { useEffect } from "react";

import SupportHero from "../components/sections/support/SupportHero";
import WhySupportMattersSection from "../components/sections/support/WhySupportMattersSection";
import WhereSupportHelpsSection from "../components/sections/support/WhereSupportHelpsSection";
import WaysToSupportSection from "../components/sections/support/WaysToSupportSection";
import TransparencySection from "../components/sections/support/TransparencySection";
import SupportFAQSection from "../components/sections/support/SupportFAQSection";

const SupportPage = () => {
  useEffect(() => {
    const previousTitle = document.title;

    let description = document.querySelector('meta[name="description"]');

    const previousDescription = description?.getAttribute("content");

    if (!description) {
      description = document.createElement("meta");
      description.setAttribute("name", "description");
      document.head.appendChild(description);
    }

    document.title =
      "Support Our Mission | ScaleZen Foundation - Education for All";

    description.setAttribute(
      "content",
      "Discover how you can support ScaleZen Foundation through volunteering, mentorship, educational expertise and community outreach to help expand access to learning opportunities.",
    );

    return () => {
      document.title = previousTitle;

      if (previousDescription !== null) {
        description.setAttribute("content", previousDescription);
      } else {
        description.remove();
      }
    };
  }, []);

  return (
    <>
      <SupportHero />
      <WhySupportMattersSection />
      <WhereSupportHelpsSection />
      <WaysToSupportSection />
      <TransparencySection />
      <SupportFAQSection />
      <InquiryForm
        id="support-enquiry"
        type="Support enquiry"
        title="Explore ways to support the mission."
        description="Register your interest in volunteering, mentoring, knowledge-sharing or future support opportunities. No donation or payment is collected through this demo."
        topics={[
          "Volunteer time",
          "Mentorship",
          "Learning resources",
          "Community outreach",
          "Other",
        ]}
      />
    </>
  );
};

export default SupportPage;
