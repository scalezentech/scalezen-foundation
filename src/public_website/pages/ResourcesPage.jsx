
import { useEffect } from "react";

import LearningSupportSection from "../components/sections/resources/LearningSupportSection";
import ResourceAccessSection from "../components/sections/resources/ResourceAccessSection";
import ResourceCategoriesSection from "../components/sections/resources/ResourceCategoriesSection";
import ResourcesCTASection from "../components/sections/resources/ResourcesCTASection";
import ResourcesFAQSection from "../components/sections/resources/ResourcesFAQSection";
import ResourcesHero from "../components/sections/resources/ResourcesHero";

const ResourcesPage = () => {
    useEffect(() => {
        const previousTitle = document.title;

        const description =
            "Explore educational resources from ScaleZen Foundation, including learning materials, exam preparation guidance, practice and assessment support, and Foundation updates.";

        document.title =
            "Educational Resources | ScaleZen Foundation - Learning & Exam Support";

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
            <ResourcesHero />
            <ResourceCategoriesSection />
            <LearningSupportSection />
            <ResourceAccessSection />
            <ResourcesFAQSection />
            <ResourcesCTASection />
        </main>
    );
};

export default ResourcesPage;
