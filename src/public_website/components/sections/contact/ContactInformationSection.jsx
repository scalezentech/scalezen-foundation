import { useQuery } from "@tanstack/react-query";
import { Globe, Info, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { publicApi } from "../../../../services/foundationApi";

const ContactInformationSection = () => {
  const { data: contact } = useQuery({
    queryKey: ["public", "settings"],
    queryFn: publicApi.getSettings,
  });

  const hasDetails =
    contact?.email || contact?.phone || contact?.address || contact?.website;

  return (
    <section className="bg-white px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl rounded-3xl border border-slate-200 bg-off-white p-6 sm:p-9">
        <div className="flex items-start gap-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-light-teal text-teal">
            <Info size={21} />
          </div>
          <div className="min-w-0 flex-1">
            <h2 className="text-xl font-bold text-navy">
              Official contact details
            </h2>

            {hasDetails ? (
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {contact.email && (
                  <p className="flex items-center gap-2.5 text-sm text-slate-700">
                    <Mail size={16} className="shrink-0 text-teal" />
                    <span>{contact.email}</span>
                  </p>
                )}
                {contact.phone && (
                  <p className="flex items-center gap-2.5 text-sm text-slate-700">
                    <Phone size={16} className="shrink-0 text-teal" />
                    <span>{contact.phone}</span>
                  </p>
                )}
                {contact.address && (
                  <p className="flex items-start gap-2.5 text-sm text-slate-700">
                    <MapPin size={16} className="mt-0.5 shrink-0 text-teal" />
                    <span>{contact.address}</span>
                  </p>
                )}
                {contact.website && (
                  <p className="flex items-center gap-2.5 text-sm text-slate-700">
                    <Globe size={16} className="shrink-0 text-teal" />
                    <a
                      href={contact.website}
                      target="_blank"
                      rel="noreferrer"
                      className="text-teal underline"
                    >
                      {contact.website}
                    </a>
                  </p>
                )}
              </div>
            ) : (
              <p className="mt-2 max-w-3xl text-sm leading-7 text-slate-600">
                Verified contact details will appear here once published by the
                Foundation. Use the enquiry form above to reach us directly.
              </p>
            )}

            <p className="mt-4 flex items-center gap-2 text-xs font-semibold text-teal">
              <MessageCircle size={15} /> Enquiry submissions are saved directly
              to the Foundation database.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactInformationSection;
