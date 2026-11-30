import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, School } from "lucide-react";
import StructuredEnquiryForm from "../components/portal/StructuredEnquiryForm";
const SchoolNominationPage = () => {
  useEffect(() => {
    document.title = "School Student Nomination | ScaleZen Foundation";
  }, []);
  const fields = [
    { name: "schoolName", label: "School name", required: true, full: true },
    {
      name: "udise",
      label: "UDISE code (optional)",
      placeholder: "If available",
    },
    {
      name: "schoolContact",
      label: "Teacher / school contact person",
      required: true,
    },
    { name: "designation", label: "Designation", required: true },
    { name: "schoolEmail", label: "School email", type: "email" },
    {
      name: "mobile",
      label: "School contact mobile",
      numeric: true,
      inputMode: "numeric",
      maxLength: 10,
    },
    { name: "studentName", label: "Student full name", required: true },
    {
      name: "className",
      label: "Current class",
      required: true,
      options: [
        "Class 5",
        "Class 6",
        "Class 7",
        "Class 8",
        "Class 9",
        "Class 10",
      ],
    },
    {
      name: "programme",
      label: "Programme of interest",
      required: true,
      options: [
        "Navodaya Entrance Preparation",
        "School Scholarship Exam Preparation",
        "Digital Learning Support",
        "Student Guidance & Mentorship",
      ],
    },
    { name: "district", label: "District", required: true },
    { name: "guardianName", label: "Parent / guardian name", required: true },
    {
      name: "phone",
      label: "Parent / guardian mobile",
      required: true,
      numeric: true,
      inputMode: "numeric",
      maxLength: 10,
    },
    {
      name: "guardianConsent",
      label: "Parent / guardian consent",
      required: true,
      options: ["Yes — consent obtained"],
    },
    {
      name: "notes",
      label: "Additional context (do not include sensitive details)",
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
              <School size={28} />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-gold">
                School outreach
              </p>
              <h1 className="mt-1 text-3xl font-bold">
                Nominate students through your school.
              </h1>
            </div>
          </div>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-white/70">
            Schools and educators can register an expression of interest in
            helping students discover future Foundation initiatives. This
            frontend form uses dummy data only. Do not enter real student
            details or documents in this prototype.
          </p>
        </div>
      </section>
      <StructuredEnquiryForm
        type="School nomination expression of interest"
        title="School nomination enquiry"
        description="This form demonstrates a school-led student nomination. It saves only a local demo record, does not reserve a seat or create an official application, and does not send any SMS or email verification. Do not enter real student data in this prototype."
        fields={fields}
        consentText="I am authorised to submit this nomination and confirm that parent or guardian permission has been obtained. I understand this is a local demo record and not a real application."
      />
    </>
  );
};
export default SchoolNominationPage;
