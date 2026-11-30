
import {
    BookOpen,
    Target,
    ShieldCheck,
    Users,
    ArrowUpRight,
    HeartHandshake,
} from "lucide-react";

const reasons = [
    {
        number: "01",
        icon: Target,
        title: "A Shared Educational Purpose",
        description:
            "Work towards a common goal of reducing educational barriers and making learning opportunities more accessible to students from financially disadvantaged backgrounds.",
    },
    {
        number: "02",
        icon: BookOpen,
        title: "Focus on Learning & Development",
        description:
            "Contribute to initiatives centred on educational access, competitive examination preparation, student guidance and meaningful learning experiences.",
    },
    {
        number: "03",
        icon: ShieldCheck,
        title: "Responsible Collaboration",
        description:
            "Build partnerships around clear objectives, defined responsibilities, appropriate safeguards and mutually agreed terms.",
    },
    {
        number: "04",
        icon: Users,
        title: "Stronger Community Connections",
        description:
            "Bring together schools, educators, organisations and communities to understand local needs and explore meaningful educational support.",
    },
];

const WhyPartnerWithUsSection = () => {
    return (
        <section className="bg-off-white px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
            <div className="mx-auto max-w-[1320px]">

                {/* Section Heading */}
                <div className="mb-12 grid gap-6 lg:grid-cols-2 lg:items-end">
                    <div>
                        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-teal/15 bg-light-teal px-4 py-2 text-sm font-semibold text-teal">
                            <HeartHandshake size={16} />
                            Why Partner With Us
                        </div>

                        <h2 className="max-w-2xl text-3xl font-bold leading-tight text-navy sm:text-4xl lg:text-[42px]">
                            Collaboration With
                            <span className="text-teal">
                                {" "}Purpose & Responsibility.
                            </span>
                        </h2>
                    </div>

                    <p className="max-w-xl text-base leading-8 text-slate-600 lg:justify-self-end">
                        Meaningful partnerships are built on shared values,
                        mutual understanding and a commitment to creating
                        better educational opportunities. We aim to develop
                        collaborations that are purposeful, inclusive and
                        responsible.
                    </p>
                </div>

                {/* Reasons Grid */}
                <div className="grid gap-6 sm:grid-cols-2">
                    {reasons.map((reason) => {
                        const Icon = reason.icon;

                        return (
                            <article
                                key={reason.number}
                                className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-8"
                            >
                                <div className="flex items-start justify-between">
                                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-light-teal text-teal transition-colors duration-300 group-hover:bg-teal group-hover:text-white">
                                        <Icon size={25} />
                                    </div>

                                    <span className="text-sm font-bold tracking-widest text-gold">
                                        {reason.number}
                                    </span>
                                </div>

                                <h3 className="mt-7 text-xl font-bold text-navy sm:text-2xl">
                                    {reason.title}
                                </h3>

                                <p className="mt-3 max-w-xl text-sm leading-7 text-slate-600 sm:text-base">
                                    {reason.description}
                                </p>

                                <div className="mt-6 flex justify-end">
                                    <ArrowUpRight
                                        size={20}
                                        className="text-teal transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                                    />
                                </div>

                                <div className="absolute bottom-0 left-0 h-1 w-0 bg-gold transition-all duration-500 group-hover:w-full" />
                            </article>
                        );
                    })}
                </div>

                {/* Bottom Message */}
                <div className="mt-8 rounded-2xl border border-teal/15 bg-light-teal/50 px-6 py-7 text-center sm:px-10">
                    <h3 className="text-xl font-bold text-navy">
                        Different Contributions. One Shared Vision.
                    </h3>

                    <p className="mx-auto mt-3 max-w-3xl text-sm leading-7 text-slate-600 sm:text-base">
                        Whether you represent a school, an organisation,
                        an academic institution or a company, your experience
                        and willingness to collaborate can help explore new
                        ways to support accessible education.
                    </p>
                </div>

            </div>
        </section>
    );
};

export default WhyPartnerWithUsSection;
