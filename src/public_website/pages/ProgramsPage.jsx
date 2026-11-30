
import { useEffect } from "react";

import AvailableProgramsSection from "../components/sections/programs/AvailableProgramsSection";
import EligibilitySection from "../components/sections/programs/EligibilitySection";
import ProgramApplicationSection from "../components/sections/programs/ProgramApplicationSection";
import ProgramsCTASection from "../components/sections/programs/ProgramsCTASection";
import ProgramsFAQSection from "../components/sections/programs/ProgramsFAQSection";
import ProgramsHero from "../components/sections/programs/ProgramsHero";
import StudentSupportSection from "../components/sections/programs/StudentSupportSection";

const ProgramsPage = () => {
    useEffect(() => {
        document.title =
            "Our Programs | ScaleZen Foundation - Educational Support";

        const description =
            "Explore ScaleZen Foundation's educational initiatives, including scholarship exam preparation, Navodaya entrance preparation, digital learning resources, assessments, and student guidance.";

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
            <ProgramsHero />
            <AvailableProgramsSection />
            <EligibilitySection />
            <StudentSupportSection />
            <ProgramApplicationSection />
            <ProgramsFAQSection />
            <ProgramsCTASection />
        </main>
    );
};

export default ProgramsPage;
