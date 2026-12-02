import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { Mail, MapPin, Phone, SearchCheck } from "lucide-react";
import { publicApi } from "../../services/foundationApi";
const groups = [
  {
    title: "Explore",
    links: [
      { label: "Home", path: "/" },
      { label: "About the Foundation", path: "/about-us" },
      { label: "Programmes", path: "/programs" },
      { label: "Our impact", path: "/impact" },
      { label: "Learning resources", path: "/resources" },
      { label: "Exam calendar", path: "/exam-calendar" },
      { label: "News & updates", path: "/updates" },
    ],
  },
  {
    title: "Student portal",
    links: [
      { label: "Apply for support", path: "/apply" },
      { label: "Track an application", path: "/track-application" },
      { label: "Request an appeal / correction", path: "/application-appeal" },
      { label: "Programme information", path: "/programs" },
      { label: "Contact", path: "/contact" },
      { label: "School nomination", path: "/school-nomination" },
    ],
  },
  {
    title: "Collaborate",
    links: [
      { label: "Get involved", path: "/get-involved" },
      { label: "Support our mission", path: "/support-our-mission" },
      { label: "Partner with us", path: "/partner" },
      { label: "CSR partnerships", path: "/csr-partnerships" },
      { label: "Volunteer registration", path: "/volunteer-registration" },
    ],
  },
];
const Footer = () => {
  const { data: contact } = useQuery({
    queryKey: ["public", "settings"],
    queryFn: publicApi.getSettings,
  });

  return (
    <footer className="bg-navy text-white">
    <div className="mx-auto max-w-[1320px] px-5 pt-14 sm:px-8 lg:pt-18">
      <div className="grid gap-10 border-b border-white/10 pb-12 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div>
          <Link to="/" className="inline-flex">
            <img
              src="/logo-full.svg"
              alt="ScaleZen Foundation"
              className="h-12 w-auto rounded-lg object-contain"
            />
          </Link>
          <p className="mt-6 max-w-sm text-sm leading-7 text-white/65">
            Working towards a future where financial limitations do not prevent
            students from accessing quality education and learning
            opportunities.
          </p>
          <p className="mt-4 text-sm font-semibold text-gold">
            Education Without Financial Barriers.
          </p>
          {(contact?.phone || contact?.email || contact?.address) && (
            <div className="mt-5 space-y-2.5 text-sm text-white/75">
              {contact.phone && (
                <a
                  href={`tel:${contact.phone.replace(/\s+/g, "")}`}
                  className="flex items-center gap-2.5 transition hover:text-gold"
                >
                  <Phone size={15} className="shrink-0 text-gold" />
                  <span>{contact.phone}</span>
                </a>
              )}
              {contact.email && (
                <a
                  href={`mailto:${contact.email}`}
                  className="flex items-center gap-2.5 transition hover:text-gold"
                >
                  <Mail size={15} className="shrink-0 text-gold" />
                  <span className="break-all">{contact.email}</span>
                </a>
              )}
              {contact.address && (
                <p className="flex items-start gap-2.5 text-white/65">
                  <MapPin size={15} className="mt-1 shrink-0 text-gold" />
                  <span>{contact.address}</span>
                </p>
              )}
            </div>
          )}
          <Link
            to="/track-application"
            className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2.5 text-sm font-semibold text-white hover:border-gold hover:text-gold"
          >
            <SearchCheck size={16} /> Track an application
          </Link>
        </div>
        {groups.map((group) => (
          <div key={group.title}>
            <h2 className="text-sm font-bold uppercase tracking-wider text-white">
              {group.title}
            </h2>
            <ul className="mt-6 space-y-4">
              {group.links.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-white/65 transition hover:text-gold"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="flex flex-col gap-4 py-7 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} ScaleZen Foundation. All rights reserved.
        </p>
        <div className="flex flex-wrap gap-5">
          <Link to="/privacy-policy" className="hover:text-gold">
            Privacy policy
          </Link>
          <Link to="/terms-and-conditions" className="hover:text-gold">
            Terms & conditions
          </Link>
          <Link to="/contact" className="hover:text-gold">
            Contact
          </Link>
          <Link to="/grievance" className="hover:text-gold">
            Grievance
          </Link>
          <Link to="/accessibility" className="hover:text-gold">
            Accessibility
          </Link>
          <Link to="/child-safeguarding" className="hover:text-gold">
            Child safeguarding
          </Link>
        </div>
      </div>
      <p className="pb-6 text-[11px] leading-5 text-white/45">
        ScaleZen Technologies — separate paid-services website:{" "}
        <a
          href="https://scalezen.in"
          target="_blank"
          rel="noreferrer"
          className="underline underline-offset-2 hover:text-gold"
        >
          scalezen.in
        </a>
      </p>
    </div>
  </footer>
  );
};
export default Footer;
