import { Link } from "react-router-dom";
import { ArrowUpRight, ShieldCheck } from "lucide-react";
const FoundationGovernanceSection = () => (
  <section className="bg-navy px-4 py-16 text-white sm:px-6 lg:px-8 lg:py-20">
    <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_.8fr] lg:items-center">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[.16em] text-gold">
          Identity & accountability
        </p>
        <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
          A social-purpose initiative with a distinct role.
        </h2>
        <p className="mt-5 max-w-2xl text-sm leading-7 text-white/70">
          ScaleZen Foundation is presented as a social initiative focused on
          educational access. It is distinct from ScaleZen Technologies'
          commercial EdTech products and paid services. Foundation participation
          must not require purchasing a commercial product.
        </p>
        <a
          href="https://scalezen.in"
          target="_blank"
          rel="noreferrer"
          className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-gold hover:text-white"
        >
          ScaleZen Technologies — separate paid-services website{" "}
          <ArrowUpRight size={16} />
        </a>
      </div>
      <div className="rounded-3xl border border-white/15 bg-white/5 p-7 sm:p-9">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-gold">
          <ShieldCheck size={24} />
        </div>
        <h3 className="mt-6 text-xl font-bold">
          Governance details will be verified.
        </h3>
        <p className="mt-3 text-sm leading-7 text-white/70">
          Leadership, legal identity, registration credentials, policies, annual
          reports and official contact information should be published only
          after they are formally confirmed and approved.
        </p>
        <div className="mt-6 border-t border-white/15 pt-5">
          <p className="text-xs leading-6 text-white/50">
            No unverified registration number, tax exemption, CSR eligibility or
            fundraising claim is presented in this prototype.
          </p>
          <Link
            to="/impact"
            className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-gold"
          >
            Our accountability approach <ArrowUpRight size={15} />
          </Link>
        </div>
      </div>
    </div>
  </section>
);
export default FoundationGovernanceSection;
