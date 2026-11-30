
import {
    Target,
    BookOpen,
    ShieldCheck,
    Users,
    CheckCircle2,
    HeartHandshake,
} from "lucide-react";

const values = [
    {
        icon: Target,
        title: "A Shared Educational Purpose",
        description:
            "Work towards a common goal of making quality learning and educational opportunities more accessible to students.",
    },
    {
        icon: BookOpen,
        title: "Focus on Learning",
        description:
            "Contribute to initiatives centred on learning resources, competitive exam preparation, and student development.",
    },
    {
        icon: ShieldCheck,
        title: "Responsible Collaboration",
        description:
            "Build partnerships around clear expectations, responsible practices, and the Foundation's approved initiatives.",
    },
    {
        icon: Users,
        title: "Community Participation",
        description:
            "Connect with schools, educators, volunteers, and institutions working towards inclusive educational opportunities.",
    },
];

const WhyCollaborateSection = () => {
    return (
        <section
            id="why-collaborate"
            className="bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24"
        >
            <div className="mx-auto max-w-[1320px]">

                {/* Section Heading */}
                <div className="mb-12 grid gap-5 lg:mb-14 lg:grid-cols-[1fr_0.8fr] lg:items-end">
                    <div>
                        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-teal/15 bg-light-teal px-4 py-2 text-sm font-semibold text-teal">
                            <HeartHandshake size={16} />
                            Why Collaborate With Us
                        </div>

                        <h2 className="max-w-2xl text-3xl font-bold leading-tight text-navy sm:text-4xl lg:text-[42px]">
                            Working Together for
                            <span className="block text-teal">
                                A More Inclusive Future.
                            </span>
                        </h2>
                    </div>

                    <p className="max-w-xl text-[15px] leading-7 text-slate-600 lg:justify-self-end">
                        Meaningful educational change requires people and
                        institutions to work towards shared goals. We aim
                        to build collaborations grounded in purpose,
                        responsibility, and a commitment to learning.
                    </p>
                </div>

                {/* Values Grid */}
                <div className="grid gap-5 sm:grid-cols-2">
                    {values.map((item, index) => {
                        const Icon = item.icon;

                        return (
                            <article
                                key={item.title}
                                className="group flex h-full gap-5 rounded-2xl border border-slate-200 bg-off-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-teal/30 hover:shadow-[0_16px_35px_-22px_rgba(14,59,66,0.3)] sm:p-7"
                            >
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-light-teal text-teal transition-colors duration-300 group-hover:bg-teal group-hover:text-white">
                                    <Icon size={23} strokeWidth={1.8} />
                                </div>

                                <div className="min-w-0">
                                    <div className="mb-2 flex items-center gap-2">
                                        <span className="text-xs font-bold tracking-wider text-gold">
                                            0{index + 1}
                                        </span>
                                        <span className="h-px w-7 bg-slate-200" />
                                    </div>

                                    <h3 className="mb-2 text-lg font-bold text-navy sm:text-xl">
                                        {item.title}
                                    </h3>

                                    <p className="text-sm leading-7 text-slate-600">
                                        {item.description}
                                    </p>
                                </div>
                            </article>
                        );
                    })}
                </div>

                {/* Commitment Note */}
                <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-teal/15 bg-light-teal/50 p-5 sm:flex-row sm:items-center sm:p-6">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-teal">
                        <CheckCircle2 size={21} />
                    </div>

                    <div>
                        <h3 className="mb-1 font-semibold text-navy">
                            Built Around Shared Values, Not Just Participation
                        </h3>

                        <p className="text-sm leading-6 text-slate-600">
                            We seek collaborations that align with our
                            educational mission and can contribute
                            meaningfully to the communities we aim to serve.
                        </p>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default WhyCollaborateSection;
