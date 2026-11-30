
import { useEffect } from "react";

import TrackApplicationHero from "../components/sections/track-application/TrackApplicationHero";
import ApplicationTrackingFormSection from "../components/sections/track-application/ApplicationTrackingFormSection";
import ApplicationStatusGuideSection from "../components/sections/track-application/ApplicationStatusGuideSection";
import ApplicationTrackingProcessSection from "../components/sections/track-application/ApplicationTrackingProcessSection";
import ApplicationTrackingFAQSection from "../components/sections/track-application/ApplicationTrackingFAQSection";
import ApplicationTrackingCTASection from "../components/sections/track-application/ApplicationTrackingCTASection";

const TrackApplicationPage = () => {
    useEffect(() => {
        const previousTitle = document.title;

        const description =
            "Learn how to track your ScaleZen Foundation application, understand application status updates and follow the next steps in the student support process.";

        let metaDescription = document.querySelector(
            'meta[name="description"]'
        );

        const previousDescription = metaDescription?.getAttribute("content");

        if (!metaDescription) {
            metaDescription = document.createElement("meta");
            metaDescription.name = "description";
            document.head.appendChild(metaDescription);
        }

        document.title =
            "Track Your Application | ScaleZen Foundation";

        metaDescription.setAttribute("content", description);

        return () => {
            document.title = previousTitle;

            if (previousDescription !== null && previousDescription !== undefined) {
                metaDescription.setAttribute(
                    "content",
                    previousDescription
                );
            } else {
                metaDescription.remove();
            }
        };
    }, []);

    return (
        <main>
            <TrackApplicationHero />
            <ApplicationTrackingFormSection />
            <ApplicationStatusGuideSection />
            <ApplicationTrackingProcessSection />
            <ApplicationTrackingFAQSection />
            <ApplicationTrackingCTASection />
        </main>
    );
};

export default TrackApplicationPage;
