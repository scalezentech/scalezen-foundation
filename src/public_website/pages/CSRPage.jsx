
import { useEffect } from "react";

import CSRHero from "../components/sections/csr/CSRHero";
import CSROpportunitiesSection from "../components/sections/csr/CSROpportunitiesSection";
import CSRProgrammeSection from "../components/sections/csr/CSRProgrammeSection";
import CSRSupportModelsSection from "../components/sections/csr/CSRSupportModelsSection";
import CSRTransparencySection from "../components/sections/csr/CSRTransparencySection";
import CSRFAQSection from "../components/sections/csr/CSRFAQSection";
import CSRContactSection from "../components/sections/csr/CSRContactSection";

const CSRPartnershipsPage = () => {
    useEffect(() => {
        const previousTitle = document.title;
        const description = document.querySelector(
            'meta[name="description"]'
        );
        const previousDescription = description?.getAttribute("content");

        document.title =
            "CSR Partnerships | ScaleZen Foundation - Corporate Collaboration";

        if (description) {
            description.setAttribute(
                "content",
                "Explore potential CSR partnerships with ScaleZen Foundation through educational programme support, digital learning initiatives, student development, school outreach and responsible institutional collaboration."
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
        <main>
            <CSRHero />
            <CSROpportunitiesSection />
            <CSRProgrammeSection />
            <CSRSupportModelsSection />
            <CSRTransparencySection />
            <CSRFAQSection />
            <CSRContactSection />
        </main>
    );
};

export default CSRPartnershipsPage;
