import { Info, MessageCircle } from "lucide-react";
const ContactInformationSection = () => (
  <section className="bg-white px-4 py-14 sm:px-6 lg:px-8">
    <div className="mx-auto max-w-6xl rounded-3xl border border-slate-200 bg-off-white p-6 sm:p-9">
      <div className="flex items-start gap-4">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-light-teal text-teal">
          <Info size={21} />
        </div>
        <div>
          <h2 className="text-xl font-bold text-navy">
            Official contact details
          </h2>
          <p className="mt-2 max-w-3xl text-sm leading-7 text-slate-600">
            Verified email, telephone, office address and communication hours
            have not been supplied for this prototype. They should be added here
            only after the Foundation confirms the official details. Until then,
            use the enquiry form above to test the frontend interaction.
          </p>
          <p className="mt-4 flex items-center gap-2 text-xs font-semibold text-teal">
            <MessageCircle size={15} /> Enquiry submissions remain in this
            browser during Phase 1.
          </p>
        </div>
      </div>
    </div>
  </section>
);
export default ContactInformationSection;
