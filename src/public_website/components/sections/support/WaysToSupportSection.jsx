
import {
    HandHeart,
    BookOpen,
    Users,
    Share2,
    School,
    Lightbulb,
    ArrowRight,
} from "lucide-react";
import { Link } from "react-router-dom";

const supportWays = [
    {
        icon: HandHeart,
        number: "01",
        title: "Volunteer Your Time",
        description:
            "Contribute your time and skills to educational initiatives, student engagement activities and community outreach.",
        examples: [
            "Support learning activities",
            "Assist with student engagement",
            "Participate in outreach initiatives",
        ],
    },
    {
        icon: BookOpen,
        number: "02",
        title: "Share Your Knowledge",
        description:
            "Use your academic or professional experience to help students explore subjects, learning strategies and future opportunities.",
        examples: [
            "Academic mentoring",
            "Career guidance",
            "Knowledge-sharing sessions",
        ],
    },
    {
        icon: Users,
        number: "03",
        title: "Connect With Communities",
        description:
            "Help us connect with schools, educators and community organisations that understand local educational needs.",
        examples: [
            "Introduce local schools",
            "Connect with educators",
            "Support community awareness",
        ],
    },
    {
        icon: Share2,
        number: "04",
        title: "Spread Awareness",
        description:
            "Help more people learn about the Foundation's mission and the importance of accessible educational opportunities.",
        examples: [
            "Share verified updates",
            "Promote educational awareness",
            "Connect interested supporters",
        ],
    },
    {
        icon: School,
        number: "05",
        title: "Support School Outreach",
        description:
            "Help identify schools and communities where students may benefit from educational guidance and learning support.",
        examples: [
            "School introductions",
            "Community coordination",
            "Educational awareness activities",
        ],
    },
    {
        icon: Lightbulb,
        number: "06",
        title: "Contribute Your Expertise",
        description:
            "Share professional skills and practical ideas that could strengthen the Foundation's educational initiatives.",
        examples: [
            "Technology and digital skills",
            "Content and learning resources",
            "Communications and operations",
        ],
    },
];

const WaysToSupportSection = () => {
    return (
        <section
            id="ways-to-support"
            className="bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24"
        >
            <div className="mx-auto max-w-[1320px]">

                {/* Heading */}
                <div className="mx-auto mb-14 max-w-3xl text-center">
                    <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-teal/15 bg-light-teal px-4 py-2 text-sm font-semibold text-teal">
                        <HandHeart size={16} />
                        Ways to Get Involved
                    </div>

                    <h2 className="text-3xl font-bold leading-tight text-navy sm:text-4xl lg:text-[42px]">
                        There Are Many Ways
                        <span className="text-teal"> to Make a Difference.</span>
                    </h2>

                    <p className="mt-5 text-base leading-8 text-slate-600 sm:text-lg">
                        Supporting accessible education is not limited
                        to financial contributions. Your time, knowledge,
                        experience and connections can also help create
                        meaningful opportunities for students.
                    </p>
                </div>

                {/* Ways to Support */}
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {supportWays.map((way) => {
                        const Icon = way.icon;

                        return (
                            <article
                                key={way.number}
                                className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-off-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-teal/30 hover:shadow-lg sm:p-7"
                            >
                                <div className="flex items-center justify-between">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-light-teal text-teal transition-colors duration-300 group-hover:bg-teal group-hover:text-white">
                                        <Icon size={23} />
                                    </div>

                                    <span className="text-sm font-semibold text-slate-300">
                                        {way.number}
                                    </span>
                                </div>

                                <h3 className="mt-6 text-xl font-bold text-navy">
                                    {way.title}
                                </h3>

                                <p className="mt-3 text-sm leading-7 text-slate-600">
                                    {way.description}
                                </p>

                                <div className="mt-6 border-t border-slate-200 pt-5">
                                    <ul className="space-y-3">
                                        {way.examples.map((example) => (
                                            <li
                                                key={example}
                                                className="flex items-start gap-2.5 text-sm text-slate-600"
                                            >
                                                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                                                <span>{example}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </article>
                        );
                    })}
                </div>

                {/* Bottom CTA */}
                <div className="mt-10 flex flex-col items-start justify-between gap-6 rounded-2xl border border-teal/15 bg-mint p-7 sm:flex-row sm:items-center sm:p-9">
                    <div className="max-w-2xl">
                        <h3 className="text-xl font-bold text-navy sm:text-2xl">
                            Your Skills and Time Can Create Opportunities.
                        </h3>

                        <p className="mt-3 text-sm leading-7 text-slate-600">
                            Tell us how you would like to contribute.
                            We can explore suitable opportunities as
                            the Foundation develops its initiatives.
                        </p>
                    </div>

                    <Link
                        to="/get-involved"
                        className="inline-flex shrink-0 items-center gap-2 rounded-full bg-teal px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-dark-teal"
                    >
                        Explore Get Involved
                        <ArrowRight size={17} />
                    </Link>
                </div>

            </div>
        </section>
    );
};

export default WaysToSupportSection;
