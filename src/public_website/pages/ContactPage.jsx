import { useEffect } from "react";
import ContactHero from "../components/sections/contact/ContactHero";
import ContactOptionsSection from "../components/sections/contact/ContactOptionsSection";
import ContactInformationSection from "../components/sections/contact/ContactInformationSection";
import InquiryForm from "../components/portal/InquiryForm";
import ContactFAQSection from "../components/sections/contact/ContactFAQSection";
const ContactPage = () => {
  useEffect(() => {
    document.title = "Contact ScaleZen Foundation";
  }, []);
  return (
    <>
      <ContactHero />
      <ContactOptionsSection />
      <InquiryForm
        id="contact-form"
        title="Tell us how we can help."
        description="Choose the topic that best matches your question. During Phase 1, submissions are saved locally in your browser as demo records only."
        type="Contact enquiry"
        topics={[
          "Student and parent enquiry",
          "Programme information",
          "Assisted registration support",
          "School collaboration",
          "Volunteer opportunities",
          "Complaint / grievance",
          "Privacy request",
          "Other",
        ]}
      />
      <ContactInformationSection />
      <ContactFAQSection />
    </>
  );
};
export default ContactPage;
