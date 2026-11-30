
import { useEffect } from "react";

import ContactHero from "../components/sections/contact/ContactHero";
import ContactOptionsSection from "../components/sections/contact/ContactOptionsSection";
import ContactFormSection from "../components/sections/contact/ContactFormSection";
import ContactInformationSection from "../components/sections/contact/ContactInformationSection";
import ContactFAQSection from "../components/sections/contact/ContactFAQSection";
import ContactCTASection from "../components/sections/contact/ContactCTASection";

const ContactPage = () => {
    useEffect(() => {
        const previousTitle = document.title;

        const description =
            "Contact ScaleZen Foundation for educational program enquiries, student and parent support, school partnerships, volunteering, and institutional collaboration.";

        document.title =
            "Contact Us | ScaleZen Foundation - Get in Touch";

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
            <ContactHero />
            <ContactOptionsSection />
            <ContactFormSection />
            <ContactInformationSection />
            <ContactFAQSection />
            <ContactCTASection />
        </main>
    );
};

export default ContactPage;
