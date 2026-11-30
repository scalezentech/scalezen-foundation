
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

        const metaDescription = document.querySelector(
            'meta[name="description"]'
        );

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
        <main>
            <PartnerHero />
            <PartnerTypesSection />
            <PartnershipOpportunitiesSection />
            <PartnershipProcessSection />
            <WhyPartnerWithUsSection />
            <PartnerFAQSection />
            <PartnerCTASection />
        </main>
    );
};

export default PartnerPage;
