
import { useEffect } from "react";

import SupportHero from "../components/sections/support/SupportHero";
import WhySupportMattersSection from "../components/sections/support/WhySupportMattersSection";
import WhereSupportHelpsSection from "../components/sections/support/WhereSupportHelpsSection";
import WaysToSupportSection from "../components/sections/support/WaysToSupportSection";
import TransparencySection from "../components/sections/support/TransparencySection";
import SupportFAQSection from "../components/sections/support/SupportFAQSection";
import SupportContactSection from "../components/sections/support/SupportContactSection";

const SupportPage = () => {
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
            "Support Our Mission | ScaleZen Foundation - Education for All";

        description.setAttribute(
            "content",
            "Discover how you can support ScaleZen Foundation through volunteering, mentorship, educational expertise and community outreach to help expand access to learning opportunities."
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
            <SupportHero />
            <WhySupportMattersSection />
            <WhereSupportHelpsSection />
            <WaysToSupportSection />
            <TransparencySection />
            <SupportFAQSection />
            <SupportContactSection />
        </main>
    );
};

export default SupportPage;
