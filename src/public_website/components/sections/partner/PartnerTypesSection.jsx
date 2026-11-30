
import {
    ArrowUpRight,
    Building2,
    GraduationCap,
    HeartHandshake,
    Landmark,
    Users,
} from "lucide-react";

const partnerTypes = [
    {
        number: "01",
        icon: GraduationCap,
        title: "Schools & Educational Institutions",
        description:
            "Collaborate with us to identify students who may benefit from educational support and help extend learning opportunities within your school community.",
        opportunities: [
            "Student outreach and awareness",
            "School-level learning initiatives",
            "Academic coordination and support",
        ],
    },
    {
        number: "02",
        icon: HeartHandshake,
        title: "NGOs & Community Organisations",
        description:
            "Work together to reach underserved communities, improve awareness and support the implementation of educational initiatives.",
        opportunities: [
            "Community outreach programmes",
            "Student identification and guidance",
            "Local implementation support",
        ],
    },
    {
        number: "03",
        icon: Building2,
        title: "Corporate & CSR Partners",
        description:
            "Explore opportunities to support educational initiatives through institutional collaboration, sponsorship discussions and responsible resource support.",
        opportunities: [
            "Educational sponsorship discussions",
            "CSR and institutional collaboration",
            "Employee volunteering initiatives",
        ],
        featured: true,
    },
    {
        number: "04",
        icon: Landmark,
        title: "Colleges & Academic Institutions",
        description:
            "Bring academic knowledge, expertise and mentorship together to create meaningful learning and development opportunities for students.",
        opportunities: [
            "Academic mentoring and guidance",
            "Knowledge-sharing initiatives",
            "Student development activities",
        ],
    },
];

const PartnerTypesSection = () => {
    return (
        <section
            id="partnership-opportunities"
            className="bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24"
        >
            <div className="mx-auto max-w-[1320px]">

                {/* Section Heading */}
                <div className="mx-auto mb-12 max-w-3xl text-center">

                    <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-teal/15 bg-light-teal px-4 py-2 text-sm font-semibold text-teal">
                        <Users size={16} />
                        Who Can Partner With Us
                    </div>

                    <h2 className="text-3xl font-bold leading-tight text-navy sm:text-4xl lg:text-[42px]">
                        Different Strengths,
                        <span className="text-teal">
                            {" "}One Shared Purpose.
                        </span>
                    </h2>

                    <p className="mt-5 text-base leading-8 text-slate-600 sm:text-lg">
                        Meaningful educational change requires collaboration
                        across communities and institutions. We welcome
                        conversations with organisations that share our
                        commitment to making learning more accessible.
                    </p>
                </div>

                {/* Partner Cards */}
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {partnerTypes.map((partner) => {
                        const Icon = partner.icon;

                        return (
                            <article
                                key={partner.number}
                                className={`group flex h-full flex-col rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${
                                    partner.featured
                                        ? "border-teal/30 bg-mint"
                                        : "border-slate-200 bg-off-white"
                                }`}
                            >
                                {/* Card Header */}
                                <div className="mb-6 flex items-center justify-between">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-light-teal text-teal">
                                        <Icon size={23} />
                                    </div>

                                    <span className="text-sm font-bold tracking-wider text-gold">
                                        {partner.number}
                                    </span>
                                </div>

                                {/* Card Content */}
                                <h3 className="min-h-[56px] text-lg font-bold leading-7 text-navy">
                                    {partner.title}
                                </h3>

                                <p className="mt-3 flex-1 text-sm leading-7 text-slate-600">
                                    {partner.description}
                                </p>

                                {/* Opportunities */}
                                <div className="mt-6 border-t border-slate-200 pt-5">
                                    <h4 className="mb-4 text-xs font-bold uppercase tracking-wider text-teal">
                                        Collaboration Opportunities
                                    </h4>

                                    <ul className="space-y-3">
                                        {partner.opportunities.map((item) => (
                                            <li
                                                key={item}
                                                className="flex items-start gap-2.5 text-sm leading-6 text-slate-600"
                                            >
                                                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {/* Bottom Accent */}
                                <div className="mt-6 flex items-center justify-between border-t border-slate-200 pt-4">
                                    <span className="text-xs font-semibold text-navy">
                                        Explore Collaboration
                                    </span>

                                    <ArrowUpRight
                                        size={18}
                                        className="text-teal transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                                    />
                                </div>
                            </article>
                        );
                    })}
                </div>

                {/* Bottom Note */}
                <div className="mt-8 rounded-2xl border border-teal/15 bg-light-teal/50 px-6 py-5 text-center">
                    <p className="text-sm leading-7 text-slate-600">
                        Every partnership begins with a conversation.
                        Collaboration opportunities depend on the
                        Foundation's priorities, available resources,
                        suitability and mutually agreed terms.
                    </p>
                </div>

            </div>
        </section>
    );
};

export default PartnerTypesSection;
