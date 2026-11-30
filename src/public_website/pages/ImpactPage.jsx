
import { useEffect } from "react";

import ImpactApproachSection from "../components/sections/Impact/ImpactApproachSection";
import ImpactAreasSection from "../components/sections/Impact/ImpactAreasSection";
import ImpactCTASection from "../components/sections/Impact/ImpactCTASection";
import ImpactHero from "../components/sections/Impact/ImpactHero";
import ImpactMeasurementSection from "../components/sections/Impact/ImpactMeasurementSection";
import ImpactTransparencySection from "../components/sections/Impact/ImpactTransparencySection";

const ImpactPage = () => {
    useEffect(() => {
        document.title =
            "Our Impact | ScaleZen Foundation - Creating Educational Opportunities";

        const description =
            "Discover how ScaleZen Foundation aims to expand access to education through learning initiatives, student support, community partnerships, responsible practices, and transparent impact measurement.";

        let metaDescription = document.querySelector(
            'meta[name="description"]'
        );

        if (!metaDescription) {
            metaDescription = document.createElement("meta");
            metaDescription.setAttribute("name", "description");
            document.head.appendChild(metaDescription);
        }

        metaDescription.setAttribute("content", description);
    }, []);

    return (
        <main>
            <ImpactHero />
            <ImpactApproachSection />
            <ImpactAreasSection />
            <ImpactMeasurementSection />
            <ImpactTransparencySection />
            <ImpactCTASection />
        </main>
    );
};

export default ImpactPage;
