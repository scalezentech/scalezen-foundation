
import { useEffect } from "react";

import CollaborationProcessSection from "../components/sections/get-involved/CollaborationProcessSection ";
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

    let metaDescription = document.querySelector(
      'meta[name="description"]'
    );

    const createdMeta = !metaDescription;

    if (!metaDescription) {
      metaDescription = document.createElement("meta");
      metaDescription.setAttribute("name", "description");
      document.head.appendChild(metaDescription);
    }

    const previousDescription =
      metaDescription.getAttribute("content");

    metaDescription.setAttribute("content", description);

    return () => {
      document.title = previousTitle;

      if (createdMeta) {
        metaDescription.remove();
      } else if (previousDescription !== null) {
        metaDescription.setAttribute(
          "content",
          previousDescription
        );
      }
    };
  }, []);

  return (
    <main>
      <GetInvolvedHero />
      <WaysToGetInvolvedSection />
      <CollaborationProcessSection />
      <WhyCollaborateSection />
      <GetInvolvedFAQSection />
      <GetInvolvedCTASection />
    </main>
  );
};

export default GetInvolvedPage;
