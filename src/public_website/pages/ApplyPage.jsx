
import { useEffect } from "react";

import ApplicationCTASection from "../components/sections/apply/ApplicationCTASection";
import ApplicationEligibilitySection from "../components/sections/apply/ApplicationEligibilitySection";
import ApplicationFAQSection from "../components/sections/apply/ApplicationFAQSection";
import ApplicationHero from "../components/sections/apply/ApplicationHero";
import ApplicationProcessSection from "../components/sections/apply/ApplicationProcessSection";
import AvailableApplicationProgramsSection from "../components/sections/apply/AvailableApplicationProgramsSection";
import StudentApplicationFormSection from "../components/sections/apply/StudentApplicationFormSection";

const ApplyPage = () => {
    useEffect(() => {
        const previousTitle = document.title;

        let description = document.querySelector(
            'meta[name="description"]'
        );

        const previousDescription = description?.getAttribute("content");

        if (!description) {
            description = document.createElement("meta");
            description.setAttribute("name", "description");
            document.head.appendChild(description);
        }

        document.title =
            "Apply for Educational Support | ScaleZen Foundation";

        description.setAttribute(
            "content",
            "Learn about ScaleZen Foundation's proposed student support programmes, eligibility requirements and application process. Application opportunities will be announced when approved programmes open."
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
        <main>
            <ApplicationHero />
            <AvailableApplicationProgramsSection />
            <ApplicationEligibilitySection />
            <ApplicationProcessSection />
            <StudentApplicationFormSection />
            <ApplicationFAQSection />
            <ApplicationCTASection />
        </main>
    );
};

export default ApplyPage;
