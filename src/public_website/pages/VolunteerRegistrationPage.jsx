import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, HeartHandshake } from "lucide-react";
import StructuredEnquiryForm from "../components/portal/StructuredEnquiryForm";
const VolunteerRegistrationPage = () => {
  useEffect(() => {
    document.title = "Volunteer Interest | ScaleZen Foundation";
  }, []);
  const fields = [
    { name: "name", label: "Full name", required: true },
    { name: "email", label: "Email address", type: "email" },
    {
      name: "phone",
      label: "Mobile number",
      required: true,
      numeric: true,
      inputMode: "numeric",
      maxLength: 10,
    },
    { name: "location", label: "City / district", required: true },
    {
      name: "interest",
      label: "Area of interest",
      options: [
        "Academic mentoring",
        "Teaching / tutoring",
        "Career guidance",
        "Learning content creation",
        "Digital skills",
        "Community outreach",
        "School coordination",
      ],
      required: true,
    },
    {
      name: "experience",
      label: "Relevant experience or skills",
      multiline: true,
      full: true,
    },
    {
      name: "availability",
      label: "Availability",
      options: ["Weekdays", "Weekends", "Flexible", "Occasional / event-based"],
      required: true,
    },
    {
      name: "message",
      label: "Why would you like to volunteer?",
      multiline: true,
      full: true,
    },
  ];
  return (
    <>
      <section className="bg-navy px-4 py-10 text-white sm:px-6">
        <div className="mx-auto max-w-6xl">
          <Link
            to="/get-involved"
            className="inline-flex items-center gap-2 text-sm font-semibold text-white/70 hover:text-white"
          >
            <ArrowLeft size={16} /> Get involved
          </Link>
          <div className="mt-8 flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-gold">
              <HeartHandshake size={28} />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-gold">
                Volunteer with us
              </p>
              <h1 className="mt-1 text-3xl font-bold">
                Share your time, skills and knowledge.
              </h1>
            </div>
          </div>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-white/70">
            Register your interest in supporting future learning and community
            initiatives. Participation will depend on programme needs,
            screening, safeguarding and availability.
          </p>
        </div>
      </section>
      <StructuredEnquiryForm
        type="Volunteer registration interest"
        title="Volunteer interest form"
        description="This is an expression of interest, not confirmation of a volunteer role. Do not share identity documents or sensitive personal information in this prototype."
        fields={fields}
        consentText="I confirm that the details are accurate and agree to be contacted if an appropriate volunteer opportunity is developed. I understand this is a local demo record."
      />
    </>
  );
};
export default VolunteerRegistrationPage;
