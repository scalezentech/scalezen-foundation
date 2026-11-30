
import {
    BookOpen,
    Wallet,
    MapPin,
    Lightbulb,
    ArrowUpRight,
} from "lucide-react";

const challenges = [
    {
        icon: Wallet,
        title: "Financial Limitations",
        description:
            "For many families, the cost of quality learning resources and competitive exam preparation can make educational opportunities difficult to access.",
    },
    {
        icon: MapPin,
        title: "Unequal Learning Access",
        description:
            "Students in underserved and rural communities may have fewer opportunities to access structured learning support and academic guidance.",
    },
    {
        icon: BookOpen,
        title: "Limited Learning Resources",
        description:
            "Access to practice materials, assessments, digital learning resources and exam preparation guidance can make a meaningful difference.",
    },
    {
        icon: Lightbulb,
        title: "Need for Guidance",
        description:
            "Students can benefit from mentorship, career awareness and direction as they make important academic decisions.",
    },
];

const WhySupportMattersSection = () => {
    return (
        <section className="bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
            <div className="mx-auto max-w-[1320px]">

                {/* Heading */}
                <div className="mx-auto mb-14 max-w-3xl text-center">
                    <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-teal/15 bg-light-teal px-4 py-2 text-sm font-semibold text-teal">
                        <Lightbulb size={16} />
                        Why Your Support Matters
                    </div>

                    <h2 className="text-3xl font-bold leading-tight text-navy sm:text-4xl lg:text-[42px]">
                        Talent Is Everywhere.
                        <span className="text-teal">
                            {" "}Opportunities Should Be Too.
                        </span>
                    </h2>

                    <p className="mt-5 text-base leading-8 text-slate-600 sm:text-lg">
                        A student's potential should not be limited by
                        financial circumstances or lack of access to
                        educational resources. We aim to help address
                        these barriers through accessible learning
                        initiatives and responsible collaboration.
                    </p>
                </div>

                {/* Challenge Cards */}
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {challenges.map((item, index) => {
                        const Icon = item.icon;

                        return (
                            <div
                                key={item.title}
                                className="group rounded-2xl border border-slate-200 bg-off-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-teal/30 hover:shadow-lg"
                            >
                                <div className="flex items-center justify-between">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-light-teal text-teal transition-colors duration-300 group-hover:bg-teal group-hover:text-white">
                                        <Icon size={23} />
                                    </div>

                                    <span className="text-sm font-semibold text-slate-300">
                                        0{index + 1}
                                    </span>
                                </div>

                                <h3 className="mt-6 text-lg font-bold text-navy">
                                    {item.title}
                                </h3>

                                <p className="mt-3 text-sm leading-7 text-slate-600">
                                    {item.description}
                                </p>
                            </div>
                        );
                    })}
                </div>

                {/* Bottom Message */}
                <div className="mt-10 flex flex-col items-start justify-between gap-6 rounded-2xl border border-teal/15 bg-mint p-7 sm:flex-row sm:items-center sm:p-9">
                    <div className="max-w-2xl">
                        <h3 className="text-xl font-bold text-navy sm:text-2xl">
                            Every Opportunity Begins With Access.
                        </h3>

                        <p className="mt-3 text-sm leading-7 text-slate-600">
                            Our goal is to create pathways for students
                            through learning resources, exam preparation,
                            mentorship and community collaboration.
                        </p>
                    </div>

                    <a
                        href="#where-support-helps"
                        className="inline-flex shrink-0 items-center gap-2 rounded-full bg-teal px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-dark-teal"
                    >
                        See Where Support Helps
                        <ArrowUpRight size={17} />
                    </a>
                </div>

            </div>
        </section>
    );
};

export default WhySupportMattersSection;
